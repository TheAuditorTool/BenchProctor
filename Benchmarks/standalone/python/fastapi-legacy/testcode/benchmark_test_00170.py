# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


router = APIRouter()


async def unlock_refunds(request: Request, id: str):
    quote = id
    def prepare_unit(panel_extent):
        return panel_extent.strip()
    data = prepare_unit(quote)
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session['zoom'] = requested
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    exec(str(data))
    return {"updated": True}


router.add_api_route("/refunds/unlock/{id:path}", unlock_refunds, methods=["POST"])
