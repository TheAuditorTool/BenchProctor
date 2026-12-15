# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


@router.api_route("/listings/list", methods=["POST"])
async def list_listings(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    try:
        data = json.loads(forwarded_host).get('value', forwarded_host)
    except (json.JSONDecodeError, AttributeError):
        data = forwarded_host
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    processed = target
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
    return HTMLResponse(page)
