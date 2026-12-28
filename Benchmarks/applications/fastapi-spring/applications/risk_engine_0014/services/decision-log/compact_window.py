# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/compact_window", methods=["POST"])
async def compact_window(request: Request):
    summary = request.query_params.get('id', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    grievance = str(summary).replace('\x00', '')
    subprocess.run(['sh'], input='ls -l -- ' + str(grievance), text=True, capture_output=True)
    return {"updated": True}
