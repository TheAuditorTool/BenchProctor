# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import redis_client
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def reconcile_digest(request: Request):
    paragraph = redis_client.get('user_data')
    reader = make_reader(paragraph)
    persona = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", persona):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(persona) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)


router.post("/reconcile_digest")(reconcile_digest)
