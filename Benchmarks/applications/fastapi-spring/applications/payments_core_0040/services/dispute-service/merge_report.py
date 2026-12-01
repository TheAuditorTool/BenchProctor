# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse
from app_runtime import db


router = APIRouter()


@router.post("/merge_report")
async def merge_report(request: Request):
    note = db.fetch_one('SELECT name FROM users LIMIT 1')
    ledger = '{}'.format(note)
    with open('/var/app/data/' + str(ledger), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
