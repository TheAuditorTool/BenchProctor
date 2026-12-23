# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def reopen_assets(request: Request):
    phrase = request.headers.get('accept', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    if phrase:
        data = phrase
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}


router.add_api_route("/assets/reopen", reopen_assets, methods=["POST"])
