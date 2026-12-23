# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/installments/detail")
async def detail_installments(request: Request):
    tile = (await request.body()).decode('utf-8')
    card_record = list(str(tile).split(','))
    content = []
    while card_record:
        content.append(card_record.pop(0).strip())
    data = ','.join(content)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
