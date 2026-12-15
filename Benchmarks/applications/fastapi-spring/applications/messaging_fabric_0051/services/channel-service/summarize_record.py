# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


@router.post("/summarize_record")
async def summarize_record(request: Request):
    caption = request.headers.get('referer', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    def normalize(value):
        return value.strip()
    bulletin = normalize(caption)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    summary = destinations.get(str(bulletin), 'https://status.pycdn.io/health')
    requests.get(str(summary), allow_redirects=False)
    return {"updated": True}
