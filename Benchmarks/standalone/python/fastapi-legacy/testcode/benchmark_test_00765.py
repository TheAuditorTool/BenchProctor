# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import io
from pydantic import create_model


router = APIRouter()


@router.post("/orders/reserve")
async def reserve_orders(request: Request):
    note = (request.headers.getlist('x-tag') or [''])[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    content_sheet = io.StringIO()
    content_sheet.write(str(note))
    data = content_sheet.getvalue()
    remark = str(data)
    if remark[:1] in ('=', '+', '-', '@', '\t', '\r'):
        remark = "'" + remark
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([remark, 'active'])
    return {"updated": True}
