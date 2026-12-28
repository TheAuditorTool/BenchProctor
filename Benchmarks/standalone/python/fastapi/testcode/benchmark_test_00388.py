# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
import contextvars


roster_piece: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/donations/notify", methods=["POST"])
async def notify_donations(request: Request):
    quote = request.query_params.get('id', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    roster_piece.set(quote)
    data = roster_piece.get()
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.app.state.active_tenant = str(data)
    return {"updated": True}
