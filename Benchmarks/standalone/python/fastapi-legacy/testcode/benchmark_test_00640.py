# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def pause_suppliers(request: Request):
    accept_value = request.headers.get('accept', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    form = FormData(payload=accept_value)
    data = form.payload
    page = request.query_params.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    processed = data
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(processed), 'status': 'active'}])
    return {"updated": True, "page": page}


router.add_api_route("/suppliers/pause", pause_suppliers, methods=["POST"])
