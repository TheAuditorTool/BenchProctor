# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
from app_runtime import db_conn


async def schedule_registrations(request: Request, field: str = Form('')):
    record = field
    data = '%s' % str(record)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
