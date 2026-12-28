# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def lock_devices(request: Request):
    record = (request.headers.getlist('x-tag') or [''])[0]
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = '%s' % str(record)
    requested = request.query_params.get('topic', 'status')
    heading_column = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = heading_column.get(str(requested), '/')
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('topic=' + str(requested),))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    raise HTTPException(status_code=303, headers={'Location': str(data)})


router.add_api_route("/devices/lock", lock_devices, methods=["POST"])
