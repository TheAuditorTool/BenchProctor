# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


router = APIRouter()


async def build_rendition(request: Request):
    memo = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    rendition = f'{memo!s}'
    with httpx.Client(base_url=str(rendition), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}


router.post("/build_rendition")(build_rendition)
