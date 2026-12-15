# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import io
from pydantic import create_model


router = APIRouter()


@router.api_route("/normalize_manifest", methods=["POST"])
async def normalize_manifest(request: Request):
    citation = request.headers.get('host', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    buffer = io.StringIO()
    buffer.write(str(citation))
    persona = buffer.getvalue()
    try:
        parsed = urlparse(persona)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", persona) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    preface = persona
    requests.head(str(preface), allow_redirects=False, timeout=5)
    return {"updated": True}
