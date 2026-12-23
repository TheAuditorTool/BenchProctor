# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/unlock")
async def unlock_rewards(request: Request):
    requested = request.query_params.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(phrase) <= 32 for phrase in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('back=' + str(requested),))
    page_leaf = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    page_leaf = create_model('_RequestModel', value=(str | None, None))(value=page_leaf).value
    def restate_strip(snapshot):
        return snapshot.strip()
    data = restate_strip(page_leaf)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
