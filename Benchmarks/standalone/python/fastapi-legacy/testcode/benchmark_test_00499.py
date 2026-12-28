# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
import re
import io
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/reconcile")
async def reconcile_periods(request: Request):
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('order_by=' + str(requested),))
    outline = getattr((await request.form()).get('upload'), 'filename', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    passage_row = io.StringIO()
    passage_row.write(str(outline))
    data = passage_row.getvalue()
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
