# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
from app_runtime import db


router = APIRouter()


@router.post("/prices/list")
async def list_prices(request: Request):
    requested = request.query_params.get('page', '')
    if requested:
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%]+\\Z")))(value=str(requested))
        except ValidationError:
            return JSONResponse({'error': 'invalid input'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    heading = request.headers.get('referer', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = '%s' % (heading,)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
