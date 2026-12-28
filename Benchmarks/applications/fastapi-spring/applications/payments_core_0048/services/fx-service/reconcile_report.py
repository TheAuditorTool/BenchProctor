# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def reconcile_report(request: Request):
    tagline = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    disbursement = strip_value(tagline)
    try:
        disbursement = int(disbursement)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(disbursement) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)


router.post("/reconcile_report")(reconcile_report)
