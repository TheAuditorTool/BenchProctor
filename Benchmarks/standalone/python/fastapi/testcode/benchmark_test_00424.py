# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/prices/assign", methods=["POST"])
async def assign_prices(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    data = str(tag_value)[:1048576]
    parsed = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
