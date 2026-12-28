# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/contacts/track")
async def track_contacts(request: Request):
    excerpt = (await request.form()).get('multipart_field', '')
    phrase_piece = 'json' if str(excerpt).lstrip().startswith('{') else 'text'
    match phrase_piece:
        case 'json':
            data = str(excerpt).strip()
        case _:
            data = str(excerpt)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
