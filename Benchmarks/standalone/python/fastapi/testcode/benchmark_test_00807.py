# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


async def publish_memberships(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    buffer = io.StringIO()
    buffer.write(str(ua_value))
    data = buffer.getvalue()
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JSONResponse({'name': name}, status_code=200)


router.add_api_route("/memberships/publish", publish_memberships, methods=["POST"])
