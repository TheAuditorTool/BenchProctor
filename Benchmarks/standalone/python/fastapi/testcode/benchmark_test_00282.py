# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
from fastapi.responses import JSONResponse
import json
import re


async def update_suppliers(request: Request):
    field = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    try:
        data = json.loads(field).get('value', field)
    except (json.JSONDecodeError, AttributeError):
        data = field
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
