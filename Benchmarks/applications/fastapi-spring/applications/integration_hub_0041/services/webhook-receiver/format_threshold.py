# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/format_threshold")
async def format_threshold(request: Request):
    synopsis = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(handshake) + "'")
    return {"updated": True}
