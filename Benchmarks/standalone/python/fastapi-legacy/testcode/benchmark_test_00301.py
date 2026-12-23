# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse


async def batch_purchases(request: Request):
    auth_header = request.headers.get('authorization', '')
    title = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
    match title:
        case 'json':
            data = str(auth_header).strip()
        case _:
            data = str(auth_header)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
