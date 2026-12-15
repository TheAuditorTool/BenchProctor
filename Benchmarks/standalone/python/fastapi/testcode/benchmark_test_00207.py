# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/discounts/review")
async def review_discounts(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    parts = str(forwarded_host).split(',')
    data = ' '.join(parts)
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
