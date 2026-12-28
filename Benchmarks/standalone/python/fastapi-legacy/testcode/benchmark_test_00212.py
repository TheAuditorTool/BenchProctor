# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
import re
import io
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/list")
async def list_segments(request: Request):
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('order_by=' + str(requested),))
    cell = getattr((await request.form()).get('upload'), 'filename', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    quote_lot = io.StringIO()
    quote_lot.write(str(cell))
    data = quote_lot.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
