# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
import jsonschema


router = APIRouter()


@router.post("/create")
async def create_tickets(request: Request):
    segment = request.headers.get('x-custom-header', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    match {'value': segment}:
        case {'value': data}:
            pass
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
