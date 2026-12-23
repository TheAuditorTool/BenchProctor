# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/trips/activate", methods=["POST"])
async def activate_trips(request: Request):
    field = request.headers.get('x-forwarded-host', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = ' '.join(str(field).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
