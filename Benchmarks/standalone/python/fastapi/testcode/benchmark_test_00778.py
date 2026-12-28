# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi import Form
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

async def estimate_suppliers(request: Request, field: str = Form('')):
    block = field
    data, _sep, _rest = str(block).partition('\x00')
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return {"updated": True}
