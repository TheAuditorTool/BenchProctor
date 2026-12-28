# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/jobs/tally")
async def tally_jobs(request: Request):
    quote = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    data = ' '.join(str(quote).split())
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return {"updated": True}
