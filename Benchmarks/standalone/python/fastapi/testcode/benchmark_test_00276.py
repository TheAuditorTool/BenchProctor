# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import jsonschema
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/prioritize")
async def prioritize_itineraries(request: Request):
    section = ((await request.form()).getlist('tags') or [''])[0]
    clause_card = {'value': section}
    data = clause_card.get('value', '')
    requested = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
