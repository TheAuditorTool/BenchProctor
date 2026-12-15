# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import json
from pydantic import create_model


router = APIRouter()


@router.post("/discounts/detail")
async def detail_discounts(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    try:
        data = json.loads(upload_text).get('value', upload_text)
    except (json.JSONDecodeError, AttributeError):
        data = upload_text
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
