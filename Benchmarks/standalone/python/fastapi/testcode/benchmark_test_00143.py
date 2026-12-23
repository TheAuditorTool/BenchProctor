# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import re
import jsonschema


class CasebookStack(BaseModel):
    payload: str = ''

router = APIRouter()


async def cancel_receipts(request: Request, req: CasebookStack):
    clause = req.payload
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data = '%s' % str(clause)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/receipts/cancel", cancel_receipts, methods=["POST"])
