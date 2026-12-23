# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def reconcile_leads(request: Request):
    content = request.headers.get('accept', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = ' '.join(str(content).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
