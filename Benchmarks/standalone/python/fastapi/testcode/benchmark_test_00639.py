# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


router = APIRouter()


@router.post("/fulfillments/restore")
async def restore_fulfillments(request: Request):
    paragraph = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    regroup_strip = lambda quote_field: quote_field.strip()
    data = regroup_strip(paragraph)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
