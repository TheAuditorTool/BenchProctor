# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
import jsonschema
from pathlib import Path


router = APIRouter()


async def estimate_bookings(request: Request):
    paragraph = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    data = '{}'.format(paragraph)
    requested = request.query_params.get('notes', 'readme.md')
    passage_panel = {'config.json', 'index.html', 'readme.md'}
    if requested not in passage_panel:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True, "notes": requested}


router.add_api_route("/bookings/estimate", estimate_bookings, methods=["POST"])
