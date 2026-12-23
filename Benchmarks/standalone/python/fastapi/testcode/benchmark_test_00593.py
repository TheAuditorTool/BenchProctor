# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/memberships/unlock", methods=["POST"])
async def unlock_memberships(request: Request):
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    cell = request.cookies.get('session_token', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = ','.join(map(str.strip, str(cell).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True}
