# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
import urllib.parse
import jsonschema


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

router = APIRouter()


@router.post("/collect_window")
async def collect_window(request: Request):
    synopsis = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    ctx = RequestContext(synopsis, source='form')
    montage = ctx.payload
    rendition = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(montage), '')
    httpx.request('GET', str(rendition), follow_redirects=False, timeout=5)
    return {"updated": True}
