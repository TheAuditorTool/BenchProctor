# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import io


router = APIRouter()


@router.api_route("/units/rate", methods=["POST"])
async def rate_units(request: Request):
    quote = ((await request.form()).getlist('tags') or [''])[0]
    heading_sheet = io.StringIO()
    heading_sheet.write(str(quote))
    data = heading_sheet.getvalue()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    raise HTTPException(status_code=303, headers={'Location': str(data)})
