# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/prescriptions/notify")
async def notify_prescriptions(request: Request):
    remark = request.headers.get('x-custom-header', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    try:
        data = json.loads(remark).get('value', remark)
    except (json.JSONDecodeError, AttributeError):
        data = remark
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)
