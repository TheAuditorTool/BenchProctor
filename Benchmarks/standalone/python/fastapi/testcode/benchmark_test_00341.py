# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import json
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/proposals/unlock", methods=["POST"])
async def unlock_proposals(request: Request):
    phrase = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = str(phrase).replace('\x00', '')
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    return Response(headers={'Refresh': '0; url=' + str(data)})
