# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/approve")
async def approve_accounts(request: Request):
    topic = getattr((await request.form()).get('upload'), 'filename', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(topic, 1)])
    db_conn.commit()
    return {"updated": True}
