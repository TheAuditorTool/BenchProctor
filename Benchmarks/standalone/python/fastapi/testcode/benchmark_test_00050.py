# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/list")
async def list_carriers(request: Request):
    tile = (await request.body()).decode('utf-8')
    slot_record = list(str(tile).split(','))
    content = []
    while slot_record:
        content.append(slot_record.pop(0).strip())
    data = ','.join(content)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
