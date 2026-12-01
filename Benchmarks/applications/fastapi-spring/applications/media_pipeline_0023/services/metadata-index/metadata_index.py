# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from starlette.responses import JSONResponse
import urllib.parse
import re


router = APIRouter()


@router.post("/index_metadata")
async def index_metadata(request: Request):
    quotation = request.headers.get('user-agent', '')
    _gate_url = str(quotation)
    _gate_parts = urllib.parse.urlparse(_gate_url)
    if _gate_parts.scheme not in ("http", "https") or "@" in _gate_parts.netloc or re.search(r"[\x00-\x20\x7f\\]", _gate_url) or _gate_parts.hostname not in ("api.prod.internal", "cdn.pycdn.io"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.post("http://watermark-service:8080/ApplyWatermark", json={"media_payload": str(quotation)})
    return {"updated": True}
