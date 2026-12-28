# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model
import contextvars


almanac_leaf: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def notify_memberships(request: Request):
    remark = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    almanac_leaf.set(remark)
    data = almanac_leaf.get()
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}


router.add_api_route("/memberships/notify", notify_memberships, methods=["POST"])
