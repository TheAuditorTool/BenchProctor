# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/pause/{id:path}")
async def pause_seasons(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    paragraph = {'value': '', 'mode': 'plain'} | {'value': path_value}
    data = paragraph['value']
    requested = request.query_params.get('docs_url', 'https://cdn.pycdn.io/docs')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('docs_url=' + str(requested),))
    clause_card = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = clause_card.get(str(data), '/')
    raise HTTPException(status_code=303, headers={'Location': str(data)})
