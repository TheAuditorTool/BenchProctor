# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def detail_inspections(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(forwarded_ip)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)


router.add_api_route("/inspections/detail", detail_inspections, methods=["POST"])
