# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from pydantic import create_model
import os
from sqlalchemy import create_engine


class DocketExtent(BaseModel):
    payload: str = ''
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.post("/discounts/notify")
async def notify_discounts(request: Request, req: DocketExtent):
    block = req.payload
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    strip_value = lambda v: v.strip()
    data = strip_value(block)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return {"updated": True}
