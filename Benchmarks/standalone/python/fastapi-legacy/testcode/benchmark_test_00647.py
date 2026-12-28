# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

async def estimate_itineraries(request: Request, id: str):
    panel = id
    def normalize(value):
        return value.strip()
    data = normalize(panel)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return {"updated": True}
