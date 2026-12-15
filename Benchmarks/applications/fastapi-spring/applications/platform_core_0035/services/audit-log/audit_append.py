# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from fastapi.responses import JSONResponse
import urllib.parse
import re
from app_runtime import db


router = APIRouter()


async def append_audit(request: Request):
    subject = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    persona = normalize(subject)
    _gate_url = str(persona)
    try:
        _gate_parts = urllib.parse.urlparse(_gate_url)
        _gate_port = _gate_parts.port if _gate_parts.port is not None else {"https": 443, "http": 80}.get(_gate_parts.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in _gate_parts.netloc or re.search(r"[\x00-\x20\x7f\\]", _gate_url) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{_gate_parts.scheme}://{_gate_parts.hostname}:{_gate_port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.post("http://quota-service:8080/EnforceQuota", json={"platform_payload": str(persona)})
    return {"updated": True}


router.post("/append_audit")(append_audit)
