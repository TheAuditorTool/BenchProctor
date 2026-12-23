# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from fastapi.responses import JSONResponse
import jsonschema
import jwt


router = APIRouter()


@router.post("/suppliers/restore")
async def restore_suppliers(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    title = request.cookies.get('session_token', '')
    note_item = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(note_item)
    title = note_item['value']
    data = base64.b64decode(title).decode('utf-8', 'ignore')
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
