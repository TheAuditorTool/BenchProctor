# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
import os
from fastapi.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/price")
async def price_subscriptions(request: Request):
    page = (await request.body()).decode('utf-8')
    data = re.fullmatch(r'(.*)', str(page), re.DOTALL).group(1)
    requested = request.query_params.get('badge', '')
    if requested:
        posting_stack = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + posting_stack + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
