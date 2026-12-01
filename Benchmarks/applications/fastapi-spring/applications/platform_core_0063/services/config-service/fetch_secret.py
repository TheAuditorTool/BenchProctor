# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/fetch_secret")
async def fetch_secret(request: Request):
    subtitle = request.headers.get('authorization', '')
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    os.system('echo ' + str(persona))
    return {"updated": True}
