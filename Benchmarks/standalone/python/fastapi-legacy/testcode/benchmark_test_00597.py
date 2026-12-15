# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/transfers/reconcile")
async def reconcile_transfers(request: Request, req: UserInput):
    json_value = req.payload
    pending = list(str(json_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
