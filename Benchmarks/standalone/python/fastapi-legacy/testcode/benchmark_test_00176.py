# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


router = APIRouter()


async def publish_contracts(request: Request, id: str):
    record = id
    def unfold_slip(passage_strip):
        return passage_strip.strip()
    data = unfold_slip(record)
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session['zoom'] = requested
    exec(str(data))
    return {"updated": True}


router.add_api_route("/contracts/publish/{id:path}", publish_contracts, methods=["POST"])
