# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


router = APIRouter()


async def plan_departments(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    if basic_user:
        data = basic_user
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True}


router.add_api_route("/departments/plan", plan_departments, methods=["POST"])
