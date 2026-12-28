# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv


router = APIRouter()


@router.post("/bids/assign/{id:path}")
async def assign_bids(request: Request, id: str):
    piece = id
    data = piece if piece else 'default'
    field_group = str(data)
    if field_group[:1] in ('=', '+', '-', '@', '\t', '\r'):
        field_group = "'" + field_group
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': field_group, 'status': 'active'}])
    return {"updated": True}
