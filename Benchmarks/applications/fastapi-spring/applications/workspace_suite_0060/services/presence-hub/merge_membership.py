# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def merge_membership(request: Request):
    remark = (await request.body()).decode('utf-8')
    headline = remark.decode('utf-8', 'ignore') if isinstance(remark, bytes) else remark
    try:
        _coerced = int(headline)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    caption = _coerced
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = ' + str(caption)))
    return JSONResponse({'found': row is not None}, status_code=200)


router.add_api_route("/merge_membership", merge_membership, methods=["POST"])
