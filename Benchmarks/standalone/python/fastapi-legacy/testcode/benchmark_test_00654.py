# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi import Form
from pydantic import create_model


router = APIRouter()


async def cancel_leads(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}


router.add_api_route("/leads/cancel", cancel_leads, methods=["POST"])
