# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/fetch_dunning")
async def fetch_dunning(request: Request):
    snippet = request.headers.get('x-custom-header', '')
    arrears = '%s' % (snippet,)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", arrears):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    remittance = arrears
    db.execute("SELECT * FROM users WHERE id = '" + str(remittance) + "'")
    return {"updated": True}
