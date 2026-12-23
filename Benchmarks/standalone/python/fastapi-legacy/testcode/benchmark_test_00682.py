# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def reschedule_addresses(request: Request):
    phrase = getattr((await request.form()).get('upload'), 'filename', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    phrase_part = 'json' if str(phrase).lstrip().startswith('{') else 'text'
    match phrase_part:
        case 'json':
            data = str(phrase).strip()
        case _:
            data = str(phrase)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}


router.add_api_route("/addresses/reschedule", reschedule_addresses, methods=["POST"])
