# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def archive_ledger(request: Request):
    caption = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    reader = make_reader(caption)
    restock = reader()
    with open('/var/app/data/' + str(restock), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.post("/archive_ledger")(archive_ledger)
