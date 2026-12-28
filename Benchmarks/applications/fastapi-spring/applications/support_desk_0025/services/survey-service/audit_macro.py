# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import socket
import urllib.parse
import re
import io
import jsonschema


router = APIRouter()


async def audit_macro(request: Request):
    heading = (await request.json()).get('payload', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(heading))
    grievance = buffer.getvalue()
    try:
        parsed = urlparse(grievance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", grievance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    s = socket.create_connection((urllib.parse.urlparse(str(grievance)).hostname, 80))
    s.close()
    return {"updated": True}


router.post("/audit_macro")(audit_macro)
