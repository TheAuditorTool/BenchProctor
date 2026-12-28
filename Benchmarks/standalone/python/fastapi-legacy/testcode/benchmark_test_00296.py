# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def create_locations(request: Request):
    passage = request.headers.get('x-forwarded-host', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    segment_batch = list(str(passage).split(','))
    fragment = []
    while segment_batch:
        fragment.append(segment_batch.pop(0).strip())
    data = ','.join(fragment)
    requested = request.query_params.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['view'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
