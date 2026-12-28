# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import socket
import urllib.parse
import re
import jsonschema


class PamphletExtent(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/reconcile")
async def reconcile_seasons(request: Request, req: PamphletExtent):
    note = req.payload
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    def recast_slip(item):
        yield item
    data = next(recast_slip(note))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    caption_leaf = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    caption_leaf.close()
    return {"updated": True}
