# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/fulfillments/list")
async def list_fulfillments(request: Request):
    draft = getattr((await request.form()).get('upload'), 'filename', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    parts = str(draft).split(',')
    data = ' '.join(parts)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
