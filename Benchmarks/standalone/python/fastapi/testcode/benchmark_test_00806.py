# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from urllib.parse import urlparse
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model


@dataclass
class DossierUnit:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/unlock")
async def unlock_tours(request: Request):
    cell = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    clause_sheet = DossierUnit(payload=cell)
    data = clause_sheet.payload
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    return RedirectResponse(url=str(data))
