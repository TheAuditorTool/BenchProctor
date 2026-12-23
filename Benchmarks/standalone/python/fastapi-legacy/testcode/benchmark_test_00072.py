# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import io
from pydantic import create_model


router = APIRouter()


@router.api_route("/campaigns/submit", methods=["POST"])
async def submit_campaigns(request: Request):
    remark = (request.headers.getlist('x-tag') or [''])[0]
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    phrase_batch = io.StringIO()
    phrase_batch.write(str(remark))
    data = phrase_batch.getvalue()
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
