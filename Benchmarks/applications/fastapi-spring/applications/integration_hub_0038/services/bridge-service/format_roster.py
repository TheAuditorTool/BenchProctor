# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db, redis_client


router = APIRouter()


@router.post("/format_roster")
async def format_roster(request: Request):
    passage = redis_client.get('user_data')
    handshake = ' '.join(str(passage).split())
    db.execute('SELECT * FROM users WHERE id = ?', (handshake,))
    return {"updated": True}
