# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/bids/create", methods=["POST"])
async def create_bids(request: Request):
    block = request.headers.get('x-custom-header', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data = block if block else 'default'
    portion_tile = json.loads(str(data)).get('profile')
    name = portion_tile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
