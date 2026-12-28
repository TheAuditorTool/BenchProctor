# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pathlib import Path
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import os
from pydantic import create_model
from app_runtime import db


async def extend_parcels(request: Request):
    topic = (request.headers.getlist('x-tag') or [''])[0]
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    parts = []
    for row_record in str(topic).split(','):
        parts.append(row_record.strip())
    data = ','.join(parts)
    requested = request.query_params.get('notes', '')
    if requested:
        listing = Path('/var/app/data').resolve()
        checked_path = (listing / requested).resolve()
        if listing not in checked_path.parents:
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('notes=' + str(requested),))
    paragraph = {'config.json', 'index.html', 'readme.md'}
    if data not in paragraph:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    with open(checked_path, 'r') as part_group:
        content_column = part_group.read()
    return PlainTextResponse(content_column)
