# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
import jsonschema


router = APIRouter()


async def build_bundle(request: Request):
    caption = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    synopsis = str(caption).replace('\x00', '')
    synopsis = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(synopsis), '')
    with httpx.Client(base_url=str(synopsis), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}


router.post("/build_bundle")(build_bundle)
