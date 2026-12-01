# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


router = APIRouter()


@router.post("/export_bundle")
async def export_bundle(request: Request):
    blurb = db.fetch_one('SELECT name FROM users LIMIT 1')
    parts = str(blurb).split(',')
    inquiry = ' '.join(parts)
    db.execute('SELECT * FROM "' + str(inquiry).replace('"', '""') + '"')
    return {"updated": True}
