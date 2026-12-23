# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


async def detail_rentals(request: Request):
    requested = request.query_params.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    listing = request.headers.get('x-forwarded-for', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    phrase_item = {'value': listing}
    data = phrase_item.get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True, "direction": requested}
