# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv


router = APIRouter()


@router.post("/reviews/batch")
async def batch_reviews(request: Request):
    entry = (await request.form()).get('multipart_field', '')
    data = str(entry).replace('\x00', '')
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
