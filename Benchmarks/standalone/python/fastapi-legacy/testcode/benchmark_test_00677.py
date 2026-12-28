# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jwt
from app_runtime import db


router = APIRouter()


@router.post("/duplicate")
async def duplicate_clinics(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    element = request.headers.get('authorization', '')
    claims = jwt.decode(str(element), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
