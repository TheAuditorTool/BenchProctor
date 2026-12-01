# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/fetch_shipment")
async def fetch_shipment(request: Request):
    snippet = request.headers.get('x-custom-header', '')
    parcel = ' '.join(str(snippet).split())
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(parcel) + "'")
    return {"updated": True}
