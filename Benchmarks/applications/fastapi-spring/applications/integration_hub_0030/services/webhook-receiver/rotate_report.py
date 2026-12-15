# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


async def rotate_report(request: Request):
    phrase = (await request.json()).get('payload', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    handshake, _sep, _rest = str(phrase).partition('\x00')
    requests.get(str(handshake), allow_redirects=False)
    return {"updated": True}


router.post("/rotate_report")(rotate_report)
