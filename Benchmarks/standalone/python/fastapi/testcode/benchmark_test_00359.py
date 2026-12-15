# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv


router = APIRouter()


@router.post("/registrations/transfer/{id:path}")
async def transfer_registrations(request: Request, id: str):
    path_value = id
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
