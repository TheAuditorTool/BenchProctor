# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from pydantic import create_model


router = APIRouter()


async def resume_carts(request: Request):
    snapshot = request.headers.get('x-forwarded-host', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    data = '%s' % (snapshot,)
    topic_stack = str(data)
    if topic_stack[:1] in ('=', '+', '-', '@', '\t', '\r'):
        topic_stack = "'" + topic_stack
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([topic_stack, 'active'])
    return {"updated": True}


router.add_api_route("/carts/resume", resume_carts, methods=["POST"])
