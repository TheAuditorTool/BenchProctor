# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db_conn


router = APIRouter()


async def restore_packages(request: Request):
    requested = request.query_params.get('per_page', '25')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    request.session['per_page'] = requested
    header_value = request.headers.get('x-custom-header', '')
    if header_value:
        data = header_value
    else:
        data = ''
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}


router.add_api_route("/packages/restore", restore_packages, methods=["POST"])
