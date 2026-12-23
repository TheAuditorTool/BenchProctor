# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from pydantic import create_model


router = APIRouter()


@router.api_route("/devices/settle", methods=["POST"])
async def settle_devices(request: Request):
    passage = request.headers.get('x-forwarded-host', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = '%s' % (passage,)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
