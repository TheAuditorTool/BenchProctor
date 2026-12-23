# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def prune_snapshot(request: Request):
    note = request.headers.get('authorization', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    summary = ','.join(parts)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(summary) + "'")
    return {"updated": True}


router.post("/prune_snapshot")(prune_snapshot)
