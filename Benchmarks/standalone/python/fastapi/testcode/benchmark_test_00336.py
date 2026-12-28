# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
from pydantic import create_model


async def tally_packages(request: Request):
    clause_card = request.headers.get('x-forwarded-for', '')
    clause_card = create_model('_RequestModel', value=(str | None, None))(value=clause_card).value
    data = str(clause_card)[:1048576]
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
