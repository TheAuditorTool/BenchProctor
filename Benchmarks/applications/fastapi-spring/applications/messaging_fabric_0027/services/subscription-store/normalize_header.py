# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/normalize_header")
async def normalize_header(request: Request):
    memo = request.headers.get('x-custom-header', '')
    reader = make_reader(memo)
    bulletin = reader()
    db.execute('SELECT * FROM "' + str(bulletin).replace('"', '""') + '"')
    return {"updated": True}
