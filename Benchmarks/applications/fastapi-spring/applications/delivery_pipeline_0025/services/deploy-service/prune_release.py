# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


router = APIRouter()


@router.post("/prune_release")
async def prune_release(request: Request):
    note = request.headers.get('referer', '')
    footnote = str(note).replace('\x00', '')
    db.execute("SELECT * FROM users WHERE id = '" + str(footnote) + "'")
    return {"updated": True}
