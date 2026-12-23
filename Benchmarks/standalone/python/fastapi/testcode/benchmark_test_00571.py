# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/menus/merge", methods=["POST"])
async def merge_menus(request: Request):
    requested = request.query_params.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    piece = request.query_params.get('id', '')
    subject_panel = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(subject_panel)
    piece = subject_panel['value']
    panel = {'value': '', 'mode': 'plain'} | {'value': piece}
    data = panel['value']
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True, "channel": requested}
