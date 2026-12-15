# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


router = APIRouter()


@router.api_route("/orders/suspend", methods=["POST"])
async def suspend_orders(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    def normalize(value):
        return value.strip()
    data = normalize(basic_user)
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    if label is not None:
        value = label.upper()
        return JSONResponse({'plan': value}, status_code=200)
    else:
        return JSONResponse({'error': 'unknown plan'}, status_code=404)
    return {"updated": True}
