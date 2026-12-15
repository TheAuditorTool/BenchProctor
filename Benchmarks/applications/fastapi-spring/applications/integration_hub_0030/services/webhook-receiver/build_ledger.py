# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


async def build_ledger(request: Request):
    phrase = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    handshake = str(phrase).replace('\x00', '')
    os.popen('ls -l -- ' + str(handshake)).read()
    return {"updated": True}


router.post("/build_ledger")(build_ledger)
