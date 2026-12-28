# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from app_runtime import db_conn


async def notify_terms(request: Request, id: str):
    extent = id
    if extent:
        data = extent
    else:
        data = ''
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
