# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from starlette.responses import JSONResponse
import urllib.parse
import re


router = APIRouter()


@router.post("/run_deploy")
async def run_deploy(request: Request):
    note = request.headers.get('authorization', '')
    footnote = f'{note!s}'
    _gate_url = str(footnote)
    _gate_parts = urllib.parse.urlparse(_gate_url)
    if _gate_parts.scheme not in ("http", "https") or "@" in _gate_parts.netloc or re.search(r"[\x00-\x20\x7f\\]", _gate_url) or _gate_parts.hostname not in ("api.prod.internal", "cdn.pycdn.io"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.post("http://release-api:8080/CutRelease", json={"delivery_payload": str(footnote)})
    return {"updated": True}
