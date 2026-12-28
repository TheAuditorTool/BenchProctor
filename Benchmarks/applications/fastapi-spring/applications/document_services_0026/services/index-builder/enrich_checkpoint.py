# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/enrich_checkpoint")
async def enrich_checkpoint(request: Request):
    preface = request.query_params.get('id', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    addendum, _sep, _rest = str(preface).partition('\x00')
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(addendum) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)
