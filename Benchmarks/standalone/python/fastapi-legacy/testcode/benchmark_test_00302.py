# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import jsonschema
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/returns/archive")
async def archive_returns(request: Request):
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    item = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    column_block = str(item).split(',')
    data = ' '.join(column_block)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
