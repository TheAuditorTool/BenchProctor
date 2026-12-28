# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def verify_ticket(request: Request):
    heading = request.headers.get('user-agent', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    grievance, _sep, _rest = str(heading).partition('\x00')
    parsed = json.JSONDecoder().decode(str(grievance))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/verify_ticket")(verify_ticket)
