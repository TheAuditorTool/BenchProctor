# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import io
import jsonschema


router = APIRouter()


@router.post("/enrich_header")
async def enrich_header(request: Request):
    paragraph = (await request.json()).get('payload', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(paragraph))
    remittance = buffer.getvalue()
    requests.get(str(remittance), allow_redirects=False)
    return {"updated": True}
