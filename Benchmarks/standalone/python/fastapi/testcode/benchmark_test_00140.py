# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def assign_venues(request: Request):
    quote = (request.headers.getlist('x-tag') or [''])[0]
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    def unfold_part(sentence_group):
        yield sentence_group
    data = next(unfold_part(quote))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}


router.add_api_route("/venues/assign", assign_venues, methods=["POST"])
