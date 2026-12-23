# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


@router.post("/render_ticket")
async def render_ticket(request: Request):
    blurb = (await request.form()).get('field', '')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    inquiry, _sep, _rest = str(blurb).partition('\x00')
    subprocess.run('echo ' + str(inquiry), shell=True)
    return {"updated": True}
