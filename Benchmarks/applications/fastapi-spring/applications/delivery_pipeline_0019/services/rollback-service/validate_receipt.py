# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.api_route("/validate_receipt", methods=["POST"])
async def validate_receipt(request: Request):
    memo = request.headers.get('accept', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    try:
        memo = int(memo)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = ' + str(memo)))
    return JSONResponse({'found': row is not None}, status_code=200)
