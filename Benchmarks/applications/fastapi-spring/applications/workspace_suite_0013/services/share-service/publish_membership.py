# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/publish_membership/{id:path}")
async def publish_membership(request: Request, id: str):
    notice = request.path_params.get('id', '')
    reader = make_reader(notice)
    memo = reader()
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(memo) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)
