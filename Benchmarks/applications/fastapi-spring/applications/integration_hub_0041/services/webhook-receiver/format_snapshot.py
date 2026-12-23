# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


@router.post("/format_snapshot")
async def format_snapshot(request: Request):
    synopsis = (await request.json()).get('payload', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    handshake, _sep, _rest = str(synopsis).partition('\x00')
    subprocess.run('echo ' + str(handshake), shell=True)
    return {"updated": True}
