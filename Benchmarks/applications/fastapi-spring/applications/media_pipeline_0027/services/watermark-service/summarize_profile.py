# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.post("/summarize_profile")
async def summarize_profile(request: Request):
    subject = request.headers.get('referer', '')
    montage, _sep, _rest = str(subject).partition('\x00')
    db_conn.executemany('UPDATE "' + str(montage).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}
