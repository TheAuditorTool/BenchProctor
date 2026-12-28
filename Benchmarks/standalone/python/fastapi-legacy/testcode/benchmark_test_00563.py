# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/patients/show")
async def show_patients(request: Request):
    passage = request.headers.get('user-agent', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = '%s' % str(passage)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
