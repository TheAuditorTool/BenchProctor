# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
import base64
import jwt
from app_runtime import db


router = APIRouter()


@router.post("/notify")
async def notify_leases(request: Request):
    requested = request.query_params.get('badge', '')
    if requested:
        sheet = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + sheet + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    record_extent = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    match {'value': record_extent}:
        case {'value': data}:
            pass
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
