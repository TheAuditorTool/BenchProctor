# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import json
from pydantic import create_model


router = APIRouter()


@router.post("/prioritize")
async def prioritize_purchases(request: Request):
    heading = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    match {'value': heading}:
        case {'value': data}:
            pass
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
