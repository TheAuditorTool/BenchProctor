# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def extend_vouchers(request: Request):
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    quote = request.query_params.get('id', '')
    clause_row = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(clause_row)
    quote = clause_row['value']
    entry = {'value': '', 'mode': 'plain'} | {'value': quote}
    data = entry['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True, "channel": requested}


router.add_api_route("/vouchers/extend", extend_vouchers, methods=["POST"])
