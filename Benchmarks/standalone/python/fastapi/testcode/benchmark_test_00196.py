# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
import os
import base64
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/approve")
async def approve_rewards(request: Request):
    cell = request.headers.get('authorization', '')
    data = base64.b64decode(cell).decode('utf-8', 'ignore')
    requested = request.query_params.get('badge', '')
    if requested:
        detail_page = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + detail_page + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
