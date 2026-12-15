# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db, db_conn


router = APIRouter()


@router.api_route("/verify_profile", methods=["POST"])
async def verify_profile(request: Request):
    note = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = str(note).split(',')
    grievance = ' '.join(parts)
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': grievance})
    return {"updated": True}
