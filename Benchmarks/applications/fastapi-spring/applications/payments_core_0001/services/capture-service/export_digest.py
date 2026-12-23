# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import io


router = APIRouter()


async def export_digest(request: Request, id: str):
    phrase = request.path_params.get('id', '')
    buffer = io.StringIO()
    buffer.write(str(phrase))
    remittance = buffer.getvalue()
    try:
        parsed = urlparse(remittance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", remittance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    httpx.request('GET', str(remittance), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/export_digest/{id:path}", export_digest, methods=["POST"])
