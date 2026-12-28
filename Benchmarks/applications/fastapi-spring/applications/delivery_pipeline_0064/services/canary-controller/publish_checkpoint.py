# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db, db_conn


router = APIRouter()


async def publish_checkpoint(request: Request):
    citation = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    memo = ','.join(parts)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(memo) + "'")
    return {"updated": True}


router.post("/publish_checkpoint")(publish_checkpoint)
