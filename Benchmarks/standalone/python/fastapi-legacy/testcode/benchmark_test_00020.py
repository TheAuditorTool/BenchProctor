# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import JSONResponse
import jwt
from app_runtime import db


async def restore_donations(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        page = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + page + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    snapshot_batch = request.headers.get('host', '')
    data = [notice for notice in [snapshot_batch, None] if notice is not None][0]
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
