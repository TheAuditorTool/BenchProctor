# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
import urllib.parse
import jsonschema


router = APIRouter()


@router.post("/publish_summary")
async def publish_summary(request: Request):
    headline = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    gauge = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(headline), '')
    httpx.request('GET', str(gauge), follow_redirects=False, timeout=5)
    return {"updated": True}
