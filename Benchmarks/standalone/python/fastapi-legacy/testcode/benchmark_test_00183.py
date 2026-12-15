# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from app_runtime import db_conn


async def create_patients(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = raw_body if raw_body else 'default'
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}
