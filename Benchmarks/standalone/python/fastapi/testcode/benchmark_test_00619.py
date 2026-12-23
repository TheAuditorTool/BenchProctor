# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


async def approve_rentals(request: Request):
    cell = request.cookies.get('session_token', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = str(cell).replace('\x00', '')
    requested = request.query_params.get('dry_run', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True, "dry_run": requested}


router.add_api_route("/rentals/approve", approve_rentals, methods=["POST"])
