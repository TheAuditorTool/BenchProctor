# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
import contextvars


layout_part: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/show")
async def show_wishlists(request: Request):
    requested = request.query_params.get('area', 'orders')
    topic = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = topic.get(str(requested), 'https://status.pycdn.io/health')
    snapshot_piece = ((await request.form()).getlist('tags') or [''])[0]
    snapshot_piece = create_model('_RequestModel', value=(str | None, None))(value=snapshot_piece).value
    layout_part.set(snapshot_piece)
    data = layout_part.get()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    requests.get(str(data), allow_redirects=False)
    return {"updated": True, "area": requested}
