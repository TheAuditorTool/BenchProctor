# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/summarize_checkpoint")
async def summarize_checkpoint(request: Request):
    paragraph = request.headers.get('x-forwarded-host', '')
    verdict, _sep, _rest = str(paragraph).partition('\x00')
    try:
        verdict = int(verdict)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = ' + str(verdict)))
    return JSONResponse({'found': row is not None}, status_code=200)
