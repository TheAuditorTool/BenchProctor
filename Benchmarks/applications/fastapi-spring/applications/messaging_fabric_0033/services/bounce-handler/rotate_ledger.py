# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/rotate_ledger")
async def rotate_ledger(request: Request):
    headline = request.headers.get('x-forwarded-host', '')
    reader = make_reader(headline)
    bulletin = reader()
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': bulletin, 'id': 1}])
    db_conn.commit()
    return {"updated": True}
