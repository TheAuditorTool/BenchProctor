# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv


router = APIRouter()


async def extend_invoices(request: Request, id: str):
    note = id
    text_lot = str(note).split(',')
    data = ' '.join(text_lot)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}


router.add_api_route("/invoices/extend/{id:path}", extend_invoices, methods=["POST"])
