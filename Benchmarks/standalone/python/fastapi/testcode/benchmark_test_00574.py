# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi.responses import JSONResponse
import re
import io


router = APIRouter()


@router.post("/listings/assign")
async def assign_listings(request: Request):
    strip = ((await request.form()).getlist('tags') or [''])[0]
    element_line = io.StringIO()
    element_line.write(str(strip))
    data = element_line.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
