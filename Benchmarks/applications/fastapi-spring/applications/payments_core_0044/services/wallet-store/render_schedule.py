# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import subprocess
import jsonschema


router = APIRouter()


@router.post("/render_schedule")
async def render_schedule(request: Request):
    heading = (await request.json()).get('payload', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    ledger = json.loads(heading).get('value', '')
    subprocess.check_output(['ls', '-l', '--', ledger])
    return {"updated": True}
