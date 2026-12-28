# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def reserve_periods(request: Request):
    notice = request.headers.get('authorization', '')
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(notice)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)


router.add_api_route("/periods/reserve", reserve_periods, methods=["POST"])
