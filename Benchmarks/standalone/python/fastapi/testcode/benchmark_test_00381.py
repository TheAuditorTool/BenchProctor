# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


roster_piece: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/suppliers/list", methods=["POST"])
async def list_suppliers(request: Request):
    listing = (await request.form()).get('multipart_field', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    roster_piece.set(listing)
    data = roster_piece.get()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}
