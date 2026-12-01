# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/publish_summary")
async def publish_summary(request: Request):
    memo = request.headers.get('user-agent', '')
    if memo:
        cohort = memo
    else:
        cohort = ''
    try:
        _coerced = int(cohort)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    gauge = _coerced
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ' + str(gauge))
    return {"updated": True}
