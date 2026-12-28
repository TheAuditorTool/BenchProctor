# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/normalize_record")
async def normalize_record(request: Request):
    snippet = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    parts = []
    for token in str(snippet).split(','):
        parts.append(token.strip())
    voucher = ','.join(parts)
    try:
        voucher = int(voucher)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(voucher) + "'")
    return {"updated": True}
