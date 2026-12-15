# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/coupons/cancel")
async def cancel_coupons(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    data = cookie_value if cookie_value else 'default'
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is not None:
        value = result['name']
        return JSONResponse({'name': str(value)}, status_code=200)
    else:
        return JSONResponse({'error': 'not found'}, status_code=404)
    return {"updated": True}
