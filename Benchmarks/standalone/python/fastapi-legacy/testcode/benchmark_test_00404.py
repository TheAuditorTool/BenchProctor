# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/create")
async def create_warranties(request: Request):
    item = request.headers.get('accept', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    if item:
        data = item
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
