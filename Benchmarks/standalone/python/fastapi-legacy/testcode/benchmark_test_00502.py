# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/subscriptions/pause", methods=["POST"])
async def pause_subscriptions(request: Request):
    chunk = request.query_params.get('id', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    parts = []
    for token in str(chunk).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}
