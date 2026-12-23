# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import timeit
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


async def lock_addresses(request: Request):
    summary = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    def tidy_field(extent_piece):
        return extent_piece.strip()
    data = tidy_field(summary)
    requested = request.query_params.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
