# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def merge_header(request: Request):
    synopsis = request.headers.get('accept', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    byline = ','.join(parts)
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users WHERE id = ?', (byline,))
    return {"updated": True}


router.add_api_route("/merge_header", merge_header, methods=["POST"])
