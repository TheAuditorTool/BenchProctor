# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


def reshape_column(part):
    def derive_entry():
        return part.strip()
    return derive_entry

router = APIRouter()


@router.post("/suspend")
async def suspend_carts(request: Request):
    quote_lot = request.headers.get('x-forwarded-host', '')
    quote_lot = create_model('_RequestModel', value=(str | None, None))(value=quote_lot).value
    cell = reshape_column(quote_lot)
    data = cell()
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = result['name']
    return JSONResponse({'name': str(value)}, status_code=200)
