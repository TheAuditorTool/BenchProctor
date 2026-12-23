# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/periods/track", methods=["POST"])
async def track_periods(request: Request):
    quote = request.headers.get('user-agent', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    form = FormData(payload=quote)
    data = form.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
