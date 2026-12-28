# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/articles/detail", methods=["POST"])
async def detail_articles(request: Request):
    element = request.headers.get('x-custom-header', '')
    data = [part_slip for part_slip in [element, None] if part_slip is not None][0]
    tile = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(tile)}, status_code=200)
