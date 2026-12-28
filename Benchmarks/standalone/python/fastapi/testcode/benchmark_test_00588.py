# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/registrations/review")
async def review_registrations(request: Request):
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    section = ((await request.form()).getlist('tags') or [''])[0]
    data = '%s' % str(section)
    slot_record = str(data)
    if slot_record[:1] in ('=', '+', '-', '@', '\t', '\r'):
        slot_record = "'" + slot_record
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([slot_record, 'active'])
    return {"updated": True, "channel": requested}
