# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model


router = APIRouter()


@router.post("/validate_screening")
async def validate_screening(request: Request):
    passage = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    verdict = [item for item in [passage, None] if item is not None][0]
    try:
        parsed = urlparse(verdict)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", verdict) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.get(str(verdict), allow_redirects=False)
    return {"updated": True}
