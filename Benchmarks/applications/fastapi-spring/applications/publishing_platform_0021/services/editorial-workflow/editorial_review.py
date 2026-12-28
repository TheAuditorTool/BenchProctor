# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from fastapi.responses import JSONResponse
import functools
import urllib.parse
import re


router = APIRouter()


@router.post("/review_editorial")
async def review_editorial(request: Request):
    preface = (await request.form()).get('multipart_field', '')
    assemble = functools.partial(''.join, [str(preface)])
    byline = assemble()
    _gate_url = str(byline)
    try:
        _gate_parts = urllib.parse.urlparse(_gate_url)
        _gate_port = _gate_parts.port if _gate_parts.port is not None else {"https": 443, "http": 80}.get(_gate_parts.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in _gate_parts.netloc or re.search(r"[\x00-\x20\x7f\\]", _gate_url) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{_gate_parts.scheme}://{_gate_parts.hostname}:{_gate_port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.post("http://syndication-feed:8080/PushSyndication", json={"publishing_payload": str(byline)})
    return {"updated": True}
