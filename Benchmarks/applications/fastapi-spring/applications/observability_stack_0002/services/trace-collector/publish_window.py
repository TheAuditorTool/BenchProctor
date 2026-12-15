# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import io
import jsonschema
from pathlib import Path


router = APIRouter()


@router.post("/publish_window")
async def publish_window(request: Request):
    headline = request.headers.get('accept', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(headline))
    cohort = buffer.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", cohort):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    gauge = cohort
    Path('/var/app/data/' + str(gauge)).write_text('data')
    return {"updated": True}
