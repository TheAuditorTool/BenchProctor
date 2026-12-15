# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.api_route("/reconcile_ledger", methods=["POST"])
async def reconcile_ledger(request: Request):
    note = request.headers.get('authorization', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    addendum = base64.b64decode(note).decode('utf-8', 'ignore')
    try:
        _coerced = int(addendum)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    dossier = _coerced
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = ' + str(dossier)))
    return JSONResponse({'found': row is not None}, status_code=200)
