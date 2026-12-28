# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jwt
from pydantic import create_model
from app_runtime import db


async def create_deliveries(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    detail_panel = request.headers.get('origin', '')
    detail_panel = create_model('_RequestModel', value=(str | None, None))(value=detail_panel).value
    data = ','.join(map(str.strip, str(detail_panel).split(',')))
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
