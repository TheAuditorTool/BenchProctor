# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def compact_window(request: Request):
    footnote = (await request.form()).get('field', '')
    montage = str(footnote).replace('\x00', '')
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id').bindparams(id=montage))
    return JSONResponse({'found': row is not None}, status_code=200)


router.add_api_route("/compact_window", compact_window, methods=["POST"])
