# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.api_route("/export_session", methods=["POST"])
async def export_session(request: Request):
    subtitle = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    persona, _sep, _rest = str(subtitle).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(persona))
    return {"updated": True}
