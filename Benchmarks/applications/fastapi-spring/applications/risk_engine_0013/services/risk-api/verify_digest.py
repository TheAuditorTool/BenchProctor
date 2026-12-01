# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


router = APIRouter()


@router.post("/verify_digest")
async def verify_digest(request: Request):
    headline = request.headers.get('x-custom-header', '')
    if headline:
        verdict = headline
    else:
        verdict = ''
    db.execute('SELECT * FROM "' + str(verdict).replace('"', '""') + '"')
    return {"updated": True}
