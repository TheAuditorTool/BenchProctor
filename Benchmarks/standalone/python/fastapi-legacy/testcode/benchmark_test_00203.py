# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from pydantic import create_model
import contextvars


edition_part: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/menus/reconcile")
async def reconcile_menus(request: Request):
    content = request.headers.get('accept', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    edition_part.set(content)
    data = edition_part.get()
    heading_row = str(data)
    if heading_row[:1] in ('=', '+', '-', '@', '\t', '\r'):
        heading_row = "'" + heading_row
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([heading_row, 'active'])
    return {"updated": True}
