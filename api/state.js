const AIRTABLE_TOKEN    = process.env.AIRTABLE_TOKEN;
const AIRTABLE_BASE_ID  = process.env.AIRTABLE_BASE_ID;
const AIRTABLE_TABLE    = process.env.AIRTABLE_TABLE || "State";
const STATE_KEY         = process.env.STATE_KEY || "tournament";
const EDIT_PASSWORD     = process.env.EDIT_PASSWORD || "";

const encodeTable = () => encodeURIComponent(AIRTABLE_TABLE);
const listUrl = () =>
  `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeTable()}` +
  `?filterByFormula=${encodeURIComponent(`{Key}="${STATE_KEY}"`)}&maxRecords=1`;
const recordUrl = id =>
  `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeTable()}/${id}`;
const tableUrl = () =>
  `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeTable()}`;

const authHeaders = () => ({
  "Authorization": `Bearer ${AIRTABLE_TOKEN}`,
  "Content-Type": "application/json"
});

async function findRecord(){
  const r = await fetch(listUrl(), { headers: authHeaders() });
  if(!r.ok) throw new Error(`Airtable list ${r.status}: ${await r.text()}`);
  const j = await r.json();
  return j.records && j.records[0] ? j.records[0] : null;
}

async function readBody(req){
  if(req.body && typeof req.body === "object") return req.body;
  if(typeof req.body === "string"){
    try { return JSON.parse(req.body); } catch { return null; }
  }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  if(!chunks.length) return null;
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch { return null; }
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if(!AIRTABLE_TOKEN || !AIRTABLE_BASE_ID){
    res.status(500).json({ error: "Missing AIRTABLE_TOKEN or AIRTABLE_BASE_ID" });
    return;
  }

  try {
    if(req.method === "GET"){
      const rec = await findRecord();
      if(!rec){ res.status(200).json({ data: null, updatedAt: null }); return; }
      const raw = rec.fields && rec.fields.Data;
      let data = null;
      if(typeof raw === "string" && raw.length){
        try { data = JSON.parse(raw); } catch { data = null; }
      }
      res.status(200).json({
        data,
        updatedAt: (rec.fields && rec.fields.UpdatedAt) || null,
        recordId: rec.id
      });
      return;
    }

    if(req.method === "PUT" || req.method === "POST"){
      if(EDIT_PASSWORD){
        const supplied = req.headers["x-edit-password"];
        if(supplied !== EDIT_PASSWORD){
          res.status(401).json({ error: "Bad or missing edit password" });
          return;
        }
      }

      const body = await readBody(req);
      if(!body || typeof body.data === "undefined"){
        res.status(400).json({ error: "Missing { data } in body" });
        return;
      }

      const now = new Date().toISOString();
      const fields = {
        Key: STATE_KEY,
        Data: JSON.stringify(body.data),
        UpdatedAt: now
      };

      const existing = await findRecord();

      let r;
      if(existing){
        r = await fetch(recordUrl(existing.id), {
          method: "PATCH",
          headers: authHeaders(),
          body: JSON.stringify({ fields })
        });
      } else {
        r = await fetch(tableUrl(), {
          method: "POST",
          headers: authHeaders(),
          body: JSON.stringify({ records: [{ fields }] })
        });
      }

      if(!r.ok){
        const txt = await r.text();
        res.status(502).json({ error: `Airtable write ${r.status}: ${txt}` });
        return;
      }

      res.status(200).json({ ok: true, updatedAt: now });
      return;
    }

    res.setHeader("Allow", "GET, PUT, POST");
    res.status(405).json({ error: `Method ${req.method} not allowed` });
  } catch(err){
    res.status(500).json({ error: String(err && err.message || err) });
  }
};
