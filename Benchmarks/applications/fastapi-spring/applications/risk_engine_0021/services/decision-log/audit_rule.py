# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import io
from pydantic import create_model


router = APIRouter()


@router.post("/audit_rule")
async def audit_rule(request: Request):
    quotation = ((await request.form()).getlist('tags') or [''])[0]
    quotation = create_model('_RequestModel', value=(str | None, None))(value=quotation).value
    buffer = io.StringIO()
    buffer.write(str(quotation))
    grievance = buffer.getvalue()
    try:
        parsed = urlparse(grievance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", grievance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    verdict = grievance
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(verdict)).hostname, 80))
    return {"updated": True}
