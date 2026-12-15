# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def review_programs(request: Request):
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': cookie_value}
    data = options['value']
    tool = shutil.which(str(data))
    if tool is not None:
        name = tool.rsplit('/', 1)[-1]
        return JSONResponse({'tool': name}, status_code=200)
    else:
        return JSONResponse({'error': 'tool not installed'}, status_code=404)
    return {"updated": True}


router.add_api_route("/programs/review", review_programs, methods=["POST"])
