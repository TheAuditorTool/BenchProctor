# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


def prepare_tile(raw):
    def arrange_line():
        return raw.strip()
    return arrange_line

router = APIRouter()


@router.post("/finalize")
async def finalize_deliveries(request: Request):
    cell = request.headers.get('referer', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    posting_stack = prepare_tile(cell)
    data = posting_stack()
    requested = request.query_params.get('threshold', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True, "threshold": requested}
