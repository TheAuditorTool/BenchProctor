# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pathlib import Path
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import os
from pydantic import create_model


async def tally_ratings(request: Request):
    field = (request.headers.getlist('x-tag') or [''])[0]
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    piece_line = str(field).split(',')
    data = ' '.join(piece_line)
    requested = request.query_params.get('cover', 'index.html')
    fragment = Path('/var/app/data').resolve()
    checked_path = (fragment / requested).resolve()
    if fragment not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    requested = os.path.exists(checked_path)
    request.session['cover'] = requested
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
