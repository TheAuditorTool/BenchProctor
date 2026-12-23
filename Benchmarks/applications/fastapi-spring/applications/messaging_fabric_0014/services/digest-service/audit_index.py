# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/audit_index", methods=["POST"])
async def audit_index(request: Request):
    summary = request.query_params.get('id', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    if summary not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.run(['sh'], input='ls -l -- ' + str(summary), text=True, capture_output=True)
    return {"updated": True}
