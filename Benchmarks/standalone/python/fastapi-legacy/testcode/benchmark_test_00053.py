# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from fastapi import Form
import urllib.parse


router = APIRouter()


async def rate_deliveries(request: Request, field: str = Form('')):
    field_value = field
    data = [item for item in [field_value, None] if item is not None][0]
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers['set-cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp


router.add_api_route("/deliveries/rate", rate_deliveries, methods=["POST"])
