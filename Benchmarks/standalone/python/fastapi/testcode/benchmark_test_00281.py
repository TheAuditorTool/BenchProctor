# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import timeit
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


async def schedule_rosters(request: Request):
    requested = request.query_params.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    tile = getattr((await request.form()).get('upload'), 'filename', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    def present_group(caption_panel):
        yield caption_panel
    data = next(present_group(tile))
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
