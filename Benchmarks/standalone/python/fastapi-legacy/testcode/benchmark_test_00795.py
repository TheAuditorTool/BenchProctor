# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pathlib import Path
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import os
from pydantic import create_model


router = APIRouter()


@router.post("/lock")
async def lock_prices(request: Request):
    outline = (request.headers.getlist('x-tag') or [''])[0]
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    portion_tile = str(outline).split(',')
    data = ' '.join(portion_tile)
    requested = request.query_params.get('cover', 'index.html')
    card = Path('/var/app/data').resolve()
    checked_path = (card / requested).resolve()
    if card not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    requested = os.path.exists(checked_path)
    request.session['cover'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
