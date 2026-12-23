# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse


router = APIRouter()


async def pin_bookings(request: Request):
    chunk = request.query_params.get('id', '')
    slot_batch = 'json' if str(chunk).lstrip().startswith('{') else 'text'
    match slot_batch:
        case 'json':
            data = str(chunk).strip()
        case _:
            data = str(chunk)
    return RedirectResponse(url=str(data))


router.add_api_route("/bookings/pin", pin_bookings, methods=["POST"])
