# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv


router = APIRouter()


async def pin_memberships(request: Request):
    content = request.headers.get('x-custom-header', '')
    data = '%s' % (content,)
    passage_card = str(data)
    if passage_card[:1] in ('=', '+', '-', '@', '\t', '\r'):
        passage_card = "'" + passage_card
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': passage_card, 'status': 'active'}])
    return {"updated": True}


router.add_api_route("/memberships/pin", pin_memberships, methods=["POST"])
