# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/prescriptions/create", methods=["POST"])
async def create_prescriptions(request: Request):
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    extent = request.headers.get('authorization', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data, _sep, _rest = str(extent).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True, "sort": requested}
