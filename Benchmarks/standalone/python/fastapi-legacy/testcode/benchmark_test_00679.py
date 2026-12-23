# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/inspections/restore", methods=["POST"])
async def restore_inspections(request: Request):
    chunk = request.headers.get('accept', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data, remark_entry, sample = str(chunk).partition('\x00')
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (result or {'name': 'anonymous'})['name']
    return JSONResponse({'name': str(value)}, status_code=200)
