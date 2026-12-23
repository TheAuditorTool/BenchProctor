# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/enrich_manifest")
async def enrich_manifest(request: Request):
    preface = request.headers.get('authorization', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    inquiry = '%s' % str(preface)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id').bindparams(id=inquiry))
    return JSONResponse({'found': row is not None}, status_code=200)
