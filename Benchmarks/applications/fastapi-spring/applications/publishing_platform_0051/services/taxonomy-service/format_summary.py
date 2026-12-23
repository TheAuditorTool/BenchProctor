# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
import jsonschema
from pathlib import Path


router = APIRouter()


@router.post("/format_summary")
async def format_summary(request: Request):
    note = request.query_params.get('id', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    byline = re.fullmatch(r'(.*)', str(note), re.DOTALL).group(1)
    Path('/var/app/data/' + str(byline)).write_text('data')
    return {"updated": True}
