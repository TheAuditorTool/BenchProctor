# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import jsonschema
from app_runtime import db


router = APIRouter()


async def track_credits(request: Request):
    requested = request.query_params.get('callback', 'https://api.prod.internal/status')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('callback=' + str(requested),))
    cookie_value = request.cookies.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    strip = {'value': cookie_value}
    data = strip.get('value', '')
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(topic_panel) <= 32 for topic_panel in data):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    raise HTTPException(status_code=303, headers={'Location': str(data)})


router.add_api_route("/credits/track", track_credits, methods=["POST"])
