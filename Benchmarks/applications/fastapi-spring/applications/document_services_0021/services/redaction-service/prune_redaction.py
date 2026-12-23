# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


async def prune_redaction(request: Request):
    note = request.headers.get('accept', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    reader = make_reader(note)
    dossier = reader()
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(dossier) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)


router.post("/prune_redaction")(prune_redaction)
