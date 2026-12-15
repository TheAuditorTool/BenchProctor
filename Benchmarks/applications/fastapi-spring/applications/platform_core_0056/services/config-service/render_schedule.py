# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema


router = APIRouter()


@router.post("/render_schedule")
async def render_schedule(request: Request):
    transcript = request.query_params.get('id', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    persona = bytes.fromhex(transcript).decode('utf-8', 'ignore')
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', persona)
    return {"updated": True}
