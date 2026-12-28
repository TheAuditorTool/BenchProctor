# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/collections/batch", methods=["POST"])
async def batch_collections(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = json.loads(raw_body).get('value', '')
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}
