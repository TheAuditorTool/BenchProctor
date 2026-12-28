# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import re
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class CasebookGroup(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/submit")
async def submit_campaigns(request: Request, req: CasebookGroup):
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    portion = req.payload
    parts = str(portion).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return FileResponse('/var/app/data/' + str(data))
