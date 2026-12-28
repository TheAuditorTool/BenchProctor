# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jwt
from fastapi.responses import JSONResponse
import base64
from app_runtime import db


async def notify_payments(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    notice_record = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    data = ','.join(map(str.strip, str(notice_record).split(',')))
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
