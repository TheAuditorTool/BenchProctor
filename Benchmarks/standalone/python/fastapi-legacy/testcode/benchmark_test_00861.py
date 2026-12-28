# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/contracts/detail", methods=["POST"])
async def detail_contracts(request: Request):
    quote = (await request.body()).decode('utf-8')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    data = str(quote).replace('\x00', '')
    content_sheet = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (content_sheet or {'name': 'anonymous'})['name']
    return JSONResponse({'name': str(value)}, status_code=200)
