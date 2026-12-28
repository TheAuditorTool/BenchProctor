# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


@router.post("/format_window")
async def format_window(request: Request):
    wording = request.headers.get('referer', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    handshake = ' '.join(str(wording).split())
    subprocess.check_output(['ls', '-l', '--', handshake])
    return {"updated": True}
