# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


@router.post("/audit_dispute")
async def audit_dispute(request: Request):
    heading = (await request.body()).decode('utf-8')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    subprocess.run('echo ' + str(heading), shell=True)
    return {"updated": True}
