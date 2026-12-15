# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/timesheets/plan", methods=["POST"])
async def plan_timesheets(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    try:
        data = json.loads(host_value).get('value', host_value)
    except (json.JSONDecodeError, AttributeError):
        data = host_value
    request.app.state.active_tenant = str(data)
    return {"updated": True}
