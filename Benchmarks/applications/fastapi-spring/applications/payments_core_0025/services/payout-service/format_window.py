# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def format_window(request: Request):
    headline = request.cookies.get('session_token', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': headline}
    ledger = options['value']
    parsed = yaml.safe_load(ledger)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/format_window")(format_window)
