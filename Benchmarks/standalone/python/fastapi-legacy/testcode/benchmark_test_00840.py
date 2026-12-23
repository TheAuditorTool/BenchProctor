# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from fastapi.responses import JSONResponse
import jsonschema
import jwt


router = APIRouter()


@router.post("/pin")
async def pin_appointments(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    extent = request.cookies.get('session_token', '')
    note_item = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(note_item)
    extent = note_item['value']
    data = base64.b64decode(extent).decode('utf-8', 'ignore')
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
