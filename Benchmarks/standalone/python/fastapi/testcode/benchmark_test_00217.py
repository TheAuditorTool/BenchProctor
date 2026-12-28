# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/clinics/show")
async def show_clinics(request: Request):
    phrase = request.headers.get('x-forwarded-for', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = str(phrase)[:1048576]
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
