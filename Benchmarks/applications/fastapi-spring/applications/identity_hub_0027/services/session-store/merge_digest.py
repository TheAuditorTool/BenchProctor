# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
import urllib.parse
import jsonschema


router = APIRouter()


@router.post("/merge_digest")
async def merge_digest(request: Request):
    subtitle = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    excerpt = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(subtitle), '')
    requests.get(str(excerpt), allow_redirects=False)
    return {"updated": True}
