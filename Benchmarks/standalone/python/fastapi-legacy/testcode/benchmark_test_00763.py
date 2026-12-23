# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def reconcile_vendors(request: Request):
    block = request.headers.get('accept', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data, text_lot, cell = str(block).partition('\x00')
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = result['name']
    return JSONResponse({'name': str(value)}, status_code=200)


router.add_api_route("/vendors/reconcile", reconcile_vendors, methods=["POST"])
