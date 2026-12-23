# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/carriers/estimate")
async def estimate_carriers(request: Request):
    panel = ((await request.form()).getlist('tags') or [''])[0]
    segment_piece = io.StringIO()
    segment_piece.write(str(panel))
    data = segment_piece.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
