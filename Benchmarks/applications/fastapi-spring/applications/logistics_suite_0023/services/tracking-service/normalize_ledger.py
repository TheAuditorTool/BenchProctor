# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
import jsonschema


router = APIRouter()


@router.post("/normalize_ledger")
async def normalize_ledger(request: Request):
    caption = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    entries = {'value': caption}
    parcel = entries.get('value', '')
    requests.get(str(parcel), allow_redirects=False)
    return {"updated": True}
