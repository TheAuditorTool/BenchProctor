# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/price")
async def price_vouchers(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    reader = make_reader(ua_value)
    data = reader()
    db_conn.execute('SELECT * FROM users WHERE id = ?', (data,))
    return {"updated": True}
