# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import io
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/transfer")
async def transfer_benefits(request: Request):
    heading = request.headers.get('x-forwarded-for', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    fragment_tile = io.StringIO()
    fragment_tile.write(str(heading))
    data = fragment_tile.getvalue()
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
