# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import os
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/export_report")
async def export_report(request: Request):
    subtitle = os.environ.get('MESSAGING_INPUT_0054', '')
    bulletin = '%s' % (subtitle,)
    try:
        _coerced = int(bulletin)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    transcript = _coerced
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ' + str(transcript))
    return {"updated": True}
