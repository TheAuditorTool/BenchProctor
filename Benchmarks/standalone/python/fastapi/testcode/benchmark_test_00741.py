# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model
from app_runtime import db_conn


async def transfer_departments(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': auth_header})
    return {"updated": True}
