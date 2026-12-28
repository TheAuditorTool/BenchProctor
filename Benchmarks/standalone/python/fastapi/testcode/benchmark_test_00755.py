# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import json
from fastapi.responses import JSONResponse
import jwt
from pydantic import create_model
from app_runtime import db


async def price_subscriptions(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    heading = request.headers.get('x-forwarded-for', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = '%s' % str(heading)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
