# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from pydantic import create_model


router = APIRouter()


@router.post("/listings/estimate")
async def estimate_listings(request: Request):
    snapshot = (request.headers.getlist('x-tag') or [''])[0]
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    def unfold_part(topic_stack):
        yield topic_stack
    data = next(unfold_part(snapshot))
    panel = str(data)
    if panel[:1] in ('=', '+', '-', '@', '\t', '\r'):
        panel = "'" + panel
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': panel, 'status': 'active'}])
    return {"updated": True}
