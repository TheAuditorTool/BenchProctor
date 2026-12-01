# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


router = APIRouter()


@router.post("/validate_threshold")
async def validate_threshold(request: Request):
    memo = request.headers.get('x-custom-header', '')
    handshake = ' '.join(str(memo).split())
    db.execute('SELECT * FROM "' + str(handshake).replace('"', '""') + '"')
    return {"updated": True}
