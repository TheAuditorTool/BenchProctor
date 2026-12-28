# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


async def validate_policy(request: Request):
    tagline = request.query_params.get('id', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    disbursement = bytes.fromhex(tagline).decode('utf-8', 'ignore')
    subprocess.call(['echo', disbursement], shell=False)
    return {"updated": True}


router.post("/validate_policy")(validate_policy)
