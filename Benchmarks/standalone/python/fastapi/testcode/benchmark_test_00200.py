# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import re
from fastapi.responses import JSONResponse


async def restore_contracts(request: Request):
    field = (await request.form()).get('multipart_field', '')
    data = ' '.join(str(field).split())
    requested = request.query_params.get('greeting', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        request.session['greeting'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
