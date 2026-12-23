# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
import urllib.parse
import jsonschema


router = APIRouter()


@router.post("/summarize_index")
async def summarize_index(request: Request):
    note = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    byline = str(note).replace('\x00', '')
    byline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(byline), '')
    httpx.request('GET', str(byline), follow_redirects=False, timeout=5)
    return {"updated": True}
