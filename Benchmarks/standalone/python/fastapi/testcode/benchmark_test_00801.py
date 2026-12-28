# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import json


router = APIRouter()


@router.post("/inspections/reserve")
async def reserve_inspections(request: Request):
    chunk = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    try:
        data = json.loads(chunk).get('value', chunk)
    except (json.JSONDecodeError, AttributeError):
        data = chunk
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
