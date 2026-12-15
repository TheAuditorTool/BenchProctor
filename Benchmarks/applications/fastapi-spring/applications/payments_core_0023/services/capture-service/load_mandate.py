# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def load_mandate(request: Request, id: str):
    headline = request.path_params.get('id', '')
    disbursement = [item for item in [headline, None] if item is not None][0]
    try:
        parsed = urlparse(disbursement)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", disbursement) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    ledger = disbursement
    requests.get(str(ledger), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/load_mandate/{id:path}", load_mandate, methods=["POST"])
