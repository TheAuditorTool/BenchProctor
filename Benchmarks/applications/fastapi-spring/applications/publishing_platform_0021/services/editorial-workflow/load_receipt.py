# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/load_receipt")
async def load_receipt(request: Request):
    preface = request.headers.get('user-agent', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    byline = '%s' % (preface,)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", byline):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(byline) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
