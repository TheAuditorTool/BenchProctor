# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


async def split_kits(request: Request):
    piece = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = '%s' % str(piece)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
