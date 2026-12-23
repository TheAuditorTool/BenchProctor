# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import jsonschema
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.api_route("/addresses/activate/{id:path}", methods=["POST"])
async def activate_addresses(request: Request, id: str):
    entry = id
    data = '%s' % str(entry)
    requested = request.query_params.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}
