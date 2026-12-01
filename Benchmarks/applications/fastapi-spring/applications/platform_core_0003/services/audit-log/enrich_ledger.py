# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


router = APIRouter()


@router.post("/enrich_ledger")
async def enrich_ledger(request: Request):
    excerpt = request.cookies.get('session_token', '')
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    db.execute("SELECT * FROM users WHERE id = '" + str(persona) + "'")
    return {"updated": True}
