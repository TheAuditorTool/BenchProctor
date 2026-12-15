# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from app_runtime import db_conn


async def estimate_tenants(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data = tag_header if tag_header else 'default'
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': data})
    return {"updated": True}
