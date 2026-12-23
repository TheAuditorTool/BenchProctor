# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/reserve")
async def reserve_estimates(request: Request):
    record = request.headers.get('origin', '')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = ' '.join(str(record).split())
    requested = request.query_params.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        request.session['device_token'] = requested
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
