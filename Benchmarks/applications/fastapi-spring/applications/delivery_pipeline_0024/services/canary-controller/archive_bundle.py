# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.post("/archive_bundle")
async def archive_bundle(request: Request):
    passage = (await request.form()).get('field', '')
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    heading = ','.join(parts)
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': heading})
    return {"updated": True}
