# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def enrich_tenant(request: Request):
    subject = request.headers.get('x-forwarded-host', '')
    persona = subject if subject else 'default'
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id'), {'id': persona})
    return JSONResponse({'found': row is not None}, status_code=200)


router.post("/enrich_tenant")(enrich_tenant)
