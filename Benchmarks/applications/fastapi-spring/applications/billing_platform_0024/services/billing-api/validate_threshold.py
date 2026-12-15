# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import json
import socket
import urllib.parse
import re
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def validate_threshold(request: Request):
    quotation = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    quotation = create_model('_RequestModel', value=(str | None, None))(value=quotation).value
    form = FormData(payload=quotation)
    remittance = form.payload
    try:
        parsed = urlparse(remittance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", remittance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    dunning = remittance
    s = socket.create_connection((urllib.parse.urlparse(str(dunning)).hostname, 80))
    s.close()
    return {"updated": True}


router.add_api_route("/validate_threshold", validate_threshold, methods=["POST"])
