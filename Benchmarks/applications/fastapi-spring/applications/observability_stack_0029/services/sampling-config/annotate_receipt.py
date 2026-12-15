# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/annotate_receipt")
async def annotate_receipt(request: Request):
    tagline = request.query_params.get('id', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    gauge = unquote(tagline)
    try:
        _coerced = int(gauge)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    cohort = _coerced
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(cohort))
    return {"updated": True}
