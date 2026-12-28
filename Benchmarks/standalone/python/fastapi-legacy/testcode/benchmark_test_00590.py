# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


def convert_slip(raw):
    def condense_lot():
        return raw.strip()
    return condense_lot

router = APIRouter()


@router.post("/publish")
async def publish_terms(request: Request):
    entry = request.headers.get('referer', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    excerpt_stack = convert_slip(entry)
    data = excerpt_stack()
    requested = request.query_params.get('threshold', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.app.state.active_tenant = str(data)
    return {"updated": True, "threshold": requested}
