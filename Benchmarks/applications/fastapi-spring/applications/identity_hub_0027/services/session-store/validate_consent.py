# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import subprocess
import jsonschema


router = APIRouter()


@router.post("/validate_consent")
async def validate_consent(request: Request):
    subtitle = (await request.body()).decode('utf-8')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    persona = base64.b64decode(subtitle).decode('utf-8', 'ignore')
    subprocess.run(['echo', persona], shell=False)
    return {"updated": True}
