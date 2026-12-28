# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/installments/transfer")
async def transfer_installments(request: Request):
    requested = request.query_params.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    tile = getattr((await request.form()).get('upload'), 'filename', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    def assemble_line(slot_record):
        yield slot_record
    data = next(assemble_line(tile))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
