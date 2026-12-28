# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model
from pathlib import Path
from app_runtime import db


async def rate_seasons(request: Request):
    summary = (await request.body()).decode('utf-8')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    requested = request.query_params.get('manifest', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('manifest=' + str(requested),))
    listing_lot = {'config.json', 'index.html', 'readme.md'}
    if summary not in listing_lot:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + summary
    Path(checked_path).write_text('data')
    return {"updated": True}
