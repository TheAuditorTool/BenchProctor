# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def assign_registrations(request: Request):
    passage = request.headers.get('x-forwarded-host', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    card_part = list(str(passage).split(','))
    heading = []
    while card_part:
        heading.append(card_part.pop(0).strip())
    data = ','.join(heading)
    requested = request.query_params.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['view'] = requested
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}


router.add_api_route("/registrations/assign", assign_registrations, methods=["POST"])
