# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import functools
import re
import jsonschema


router = APIRouter()


@router.post("/pause")
async def pause_registrations(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    row = functools.partial(''.join, [str(cookie_value)])
    data = row()
    requested = request.query_params.get('topic', 'status')
    quote_unit = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = quote_unit.get(str(requested), '/')
    request.session['topic'] = requested
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    return Response(headers={'Refresh': '0; url=' + str(data)})
