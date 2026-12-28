# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model


router = APIRouter()


@router.post("/suspend")
async def suspend_payments(request: Request):
    quote = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    sheet_leaf = {'value': '', 'mode': 'plain'} | {'value': quote}
    data = sheet_leaf['value']
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
