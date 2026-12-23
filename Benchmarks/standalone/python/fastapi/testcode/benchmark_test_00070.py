# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def unlock_suppliers(request: Request):
    sheet = request.cookies.get('session_token', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = str(sheet).replace('\x00', '')
    requested = request.query_params.get('dry_run', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True, "dry_run": requested}


router.add_api_route("/suppliers/unlock", unlock_suppliers, methods=["POST"])
