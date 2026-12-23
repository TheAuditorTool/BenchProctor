# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from pydantic import create_model


router = APIRouter()


@router.post("/shipments/pin")
async def pin_shipments(request: Request):
    item = getattr((await request.form()).get('upload'), 'filename', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    passage_card = 'json' if str(item).lstrip().startswith('{') else 'text'
    match passage_card:
        case 'json':
            data = str(item).strip()
        case _:
            data = str(item)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
