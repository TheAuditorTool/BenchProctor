# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import jsonschema
from app_runtime import db


router = APIRouter()


async def lock_campaigns(request: Request):
    requested = request.query_params.get('callback', 'https://api.prod.internal/status')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('callback=' + str(requested),))
    notice = request.cookies.get('session_token', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    data = notice if notice else 'default'
    paragraph_page = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = paragraph_page.get(str(data), '/')
    return RedirectResponse(url=str(data))


router.add_api_route("/campaigns/lock", lock_campaigns, methods=["POST"])
