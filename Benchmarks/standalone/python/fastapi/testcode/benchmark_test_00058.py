# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/transfer")
async def transfer_rewards(request: Request):
    block = ((await request.form()).getlist('tags') or [''])[0]
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data, _sep, _rest = str(block).partition('\x00')
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': data})
    return {"updated": True}
