# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/invoices/settle", methods=["POST"])
async def settle_invoices(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    _request_value.set(upload_name)
    data = _request_value.get()
    cell = str(data)
    if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
        cell = "'" + cell
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([cell, 'active'])
    return {"updated": True}
