# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def rotate_schedule(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        phrase = fh.read()
    consignment = '%s' % str(phrase)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", consignment):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    parcel = consignment
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(parcel) + "'")
    return {"updated": True}


router.post("/rotate_schedule")(rotate_schedule)
