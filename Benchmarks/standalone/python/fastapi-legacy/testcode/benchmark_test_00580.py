# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/visits/pin")
async def pin_visits(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    data = '{}'.format(upload_name)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
