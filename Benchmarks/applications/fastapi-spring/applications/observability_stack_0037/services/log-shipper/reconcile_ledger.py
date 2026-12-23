# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.api_route("/reconcile_ledger", methods=["POST"])
async def reconcile_ledger(request: Request):
    snippet = os.environ.get('TELEMETRY_INPUT_0037', '')
    gauge = '%s' % str(snippet)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM "' + str(gauge).replace('"', '""') + '"'))
    return JSONResponse({'found': row is not None}, status_code=200)
