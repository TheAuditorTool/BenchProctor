# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from app_runtime import db


router = APIRouter()


@router.post("/fetch_checkpoint")
async def fetch_checkpoint(request: Request):
    footnote = request.cookies.get('session_token', '')
    bulletin = base64.b64decode(footnote).decode('utf-8', 'ignore')
    db.execute("SELECT * FROM users WHERE id = '" + str(bulletin) + "'")
    return {"updated": True}
