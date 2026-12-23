# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
import jwt


async def cancel_estimates(request: Request):
    requested = request.query_params.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    chunk = request.headers.get('accept', '')
    data = f'{chunk!s}'
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    if not isinstance(invite, dict) or invite.get('iss') != 'https://issuer.internal' or invite.get('aud') != 'orders-api':
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
