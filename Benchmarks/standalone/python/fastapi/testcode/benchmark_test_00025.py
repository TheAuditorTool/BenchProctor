# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi import Form
from pydantic import create_model


router = APIRouter()


@router.post("/vendors/merge")
async def merge_vendors(request: Request, field: str = Form('')):
    requested = request.query_params.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
    piece = field
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data, cell_batch, passage = str(piece).partition('\x00')
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True, "signature": requested}
