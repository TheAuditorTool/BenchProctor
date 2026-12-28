# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
import base64
import jwt


async def track_events(request: Request):
    subject = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    data = str(subject)[:1048576]
    requested = request.query_params.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['device_token'] = requested
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
