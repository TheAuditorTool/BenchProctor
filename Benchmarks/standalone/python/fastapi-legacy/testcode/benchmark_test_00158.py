# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv


router = APIRouter()


@router.api_route("/leads/merge", methods=["POST"])
async def merge_leads(request: Request):
    page = request.headers.get('x-custom-header', '')
    data = '%s' % (page,)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
