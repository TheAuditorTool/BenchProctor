# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
import jsonschema


router = APIRouter()


async def rotate_header(request: Request):
    wording = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    try:
        ledger = json.loads(wording).get('value', wording)
    except (json.JSONDecodeError, AttributeError):
        ledger = wording
    httpx.request('GET', str(ledger), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/rotate_header")(rotate_header)
