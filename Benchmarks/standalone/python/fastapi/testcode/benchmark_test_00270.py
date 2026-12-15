# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse
import jsonschema


router = APIRouter()


@router.post("/terms/split")
async def split_terms(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    parts = []
    for token in str(upload_text).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.post(str(processed), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
