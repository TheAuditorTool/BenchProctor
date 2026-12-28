# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/facilities/track", methods=["POST"])
async def track_facilities(request: Request, field: str = Form('')):
    cell = field
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data, portion_leaf, paragraph = str(cell).partition('\x00')
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}
