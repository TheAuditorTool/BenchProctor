# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def compact_carrier(request: Request):
    phrase = (await request.body()).decode('utf-8')
    parcel, _sep, _rest = str(phrase).partition('\x00')
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(parcel) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)


router.post("/compact_carrier")(compact_carrier)
