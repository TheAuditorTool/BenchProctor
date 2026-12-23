# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
import jwt
from pydantic import create_model


router = APIRouter()


@router.post("/inspections/prioritize")
async def prioritize_inspections(request: Request):
    memo = request.headers.get('x-forwarded-for', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = str(memo)[:1048576]
    requested = request.query_params.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
