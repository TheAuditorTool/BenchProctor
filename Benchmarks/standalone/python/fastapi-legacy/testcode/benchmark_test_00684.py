# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/visits/restore", methods=["POST"])
async def restore_visits(request: Request):
    passage = (await request.form()).get('multipart_field', '')
    content_tile = 'json' if str(passage).lstrip().startswith('{') else 'text'
    match content_tile:
        case 'json':
            data = str(passage).strip()
        case _:
            data = str(passage)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
