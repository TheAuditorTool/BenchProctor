# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
import urllib.parse
import jsonschema


router = APIRouter()


async def resolve_window(request: Request):
    phrase = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    parts = str(phrase).split(',')
    handshake = ' '.join(parts)
    paragraph = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    requests.get(str(paragraph), allow_redirects=False)
    return {"updated": True}


router.post("/resolve_window")(resolve_window)
