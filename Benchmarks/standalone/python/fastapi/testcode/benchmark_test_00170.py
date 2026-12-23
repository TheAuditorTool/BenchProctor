# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model


router = APIRouter()


async def suspend_timesheets(request: Request):
    panel = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    data = str(panel).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}


router.add_api_route("/timesheets/suspend", suspend_timesheets, methods=["POST"])
