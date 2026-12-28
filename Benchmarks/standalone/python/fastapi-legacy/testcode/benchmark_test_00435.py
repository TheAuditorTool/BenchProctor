# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.post("/reassign/{id:path}")
async def reassign_units(request: Request, id: str):
    snapshot = id
    def normalize(value):
        return value.strip()
    data = normalize(snapshot)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = :id', {'id': data})
    return {"updated": True}
