# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
import urllib.parse
import jsonschema


router = APIRouter()


@router.post("/build_policy")
async def build_policy(request: Request):
    snippet = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    montage, _sep, _rest = str(snippet).partition('\x00')
    montage = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(montage), '')
    httpx.request('GET', str(montage), follow_redirects=False, timeout=5)
    return {"updated": True}
