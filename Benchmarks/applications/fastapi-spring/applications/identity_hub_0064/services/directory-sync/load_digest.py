# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/load_digest/{id:path}")
async def load_digest(request: Request, id: str):
    passage = request.path_params.get('id', '')
    reader = make_reader(passage)
    persona = reader()
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(persona) + "'")
    return {"updated": True}
