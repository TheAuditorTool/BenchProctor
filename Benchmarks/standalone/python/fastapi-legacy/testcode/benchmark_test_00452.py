# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from urllib.parse import unquote
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


@router.api_route("/trainings/prioritize", methods=["POST"])
async def prioritize_trainings(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    data = unquote(cookie_value)
    requested = request.query_params.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['sort'] = requested
    note = str(data)
    if note[:1] in ('=', '+', '-', '@', '\t', '\r'):
        note = "'" + note
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([note])
    return {"updated": True}
