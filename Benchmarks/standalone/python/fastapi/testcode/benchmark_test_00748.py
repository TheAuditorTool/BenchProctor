# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model
from app_runtime import db
import contextvars


layout_part: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def resume_estimates(request: Request, id: str):
    note = id
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    layout_part.set(note)
    data = layout_part.get()
    requested = request.query_params.get('offset', '0')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.\\-]+$")))(value=str(requested))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True, "offset": requested}


router.add_api_route("/estimates/resume/{id:path}", resume_estimates, methods=["POST"])
