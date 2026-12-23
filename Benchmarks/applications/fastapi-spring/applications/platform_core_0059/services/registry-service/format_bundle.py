# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.post("/format_bundle")
async def format_bundle(request: Request):
    summary = (await request.form()).get('field', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    handshake = '%s' % str(summary)
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(handshake))
    return {"updated": True}
