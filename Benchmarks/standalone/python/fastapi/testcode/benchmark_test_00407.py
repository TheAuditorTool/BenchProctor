# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/resume")
async def resume_reservations(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    def normalize(value):
        return value.strip()
    data = normalize(ua_value)
    db_conn.execute('SELECT * FROM users WHERE id = ?', (data,))
    return {"updated": True}
