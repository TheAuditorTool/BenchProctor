# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/extend")
async def extend_milestones(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    pending = list(str(forwarded_ip).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
