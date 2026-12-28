# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import socket
import urllib.parse
import re
import jsonschema


router = APIRouter()


@router.api_route("/audit_schedule", methods=["POST"])
async def audit_schedule(request: Request):
    note = (await request.json()).get('payload', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    kind = 'json' if str(note).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            summary = str(note).strip()
        case _:
            summary = str(note)
    try:
        parsed = urlparse(summary)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", summary) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    s = socket.create_connection((urllib.parse.urlparse(str(summary)).hostname, 80))
    s.close()
    return {"updated": True}
