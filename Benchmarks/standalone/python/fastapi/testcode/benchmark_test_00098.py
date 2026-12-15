# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.post("/extend/{id:path}")
async def extend_collections(request: Request, id: str):
    path_value = id
    strip_value = lambda v: v.strip()
    data = strip_value(path_value)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return {"updated": True}
