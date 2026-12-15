# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from pydantic import create_model


router = APIRouter()


@router.post("/dispatches/rank")
async def rank_dispatches(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data, _sep, _rest = str(raw_body).partition('\x00')
    cell = str(data)
    if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
        cell = "'" + cell
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': cell, 'status': 'active'}])
    return {"updated": True}
