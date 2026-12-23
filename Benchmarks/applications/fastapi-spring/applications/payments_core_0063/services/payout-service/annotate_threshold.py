# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def annotate_threshold(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        transcript = fh.read()
    ledger = '{}'.format(transcript)
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(ledger)))
    return JSONResponse({'found': row is not None}, status_code=200)


router.post("/annotate_threshold")(annotate_threshold)
