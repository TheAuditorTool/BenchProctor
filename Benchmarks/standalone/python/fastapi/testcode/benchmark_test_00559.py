# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def pin_registrations(request: Request):
    column = request.headers.get('authorization', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    extent_piece = {'value': column}
    data = extent_piece.get('value', '')
    text = json.loads(data)
    return JSONResponse({'parsed': str(text)}, status_code=200)


router.add_api_route("/registrations/pin", pin_registrations, methods=["POST"])
