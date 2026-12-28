# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


profile_unit: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def plan_reservations(request: Request):
    sheet = (await request.form()).get('multipart_field', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    profile_unit.set(sheet)
    data = profile_unit.get()
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}


router.add_api_route("/reservations/plan", plan_reservations, methods=["POST"])
