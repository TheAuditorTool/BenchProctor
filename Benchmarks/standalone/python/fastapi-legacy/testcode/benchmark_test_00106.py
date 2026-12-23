# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import functools
import jwt
from app_runtime import db


router = APIRouter()


@router.api_route("/collections/update", methods=["POST"])
async def update_collections(request: Request):
    auth_header = request.headers.get('authorization', '')
    part = functools.partial(''.join, [str(auth_header)])
    data = part()
    requested = request.query_params.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
