# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import subprocess
import jsonschema


router = APIRouter()


async def normalize_receipt(request: Request):
    citation = (await request.json()).get('payload', '')
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    dunning = json.loads(citation).get('value', '')
    subprocess.run(['sh'], input='ls -l -- ' + str(dunning), text=True, capture_output=True)
    return {"updated": True}


router.add_api_route("/normalize_receipt", normalize_receipt, methods=["POST"])
