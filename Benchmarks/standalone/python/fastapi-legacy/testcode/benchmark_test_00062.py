# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def pause_bookings(request: Request):
    outline = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = '%s' % str(outline)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}


router.add_api_route("/bookings/pause", pause_bookings, methods=["POST"])
