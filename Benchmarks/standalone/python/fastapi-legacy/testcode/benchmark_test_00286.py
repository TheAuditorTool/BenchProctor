# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


async def detail_kits(request: Request):
    requested = request.query_params.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    phrase = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    quote_record = str(phrase).split(',')
    data = ' '.join(quote_record)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
