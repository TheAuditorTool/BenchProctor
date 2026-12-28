# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
from app_runtime import db


async def show_shifts(request: Request):
    summary = request.cookies.get('session_token', '')
    data, page_leaf, segment_piece = str(summary).partition('\x00')
    requested = request.query_params.get('cover', 'index.html')
    title_batch = {'config.json', 'index.html', 'readme.md'}
    if requested not in title_batch:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('cover=' + str(requested),))
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
