# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from app_runtime import db_conn


async def duplicate_batches(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = raw_body if raw_body else 'default'
    db_conn.executemany('UPDATE "' + str(data).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}
