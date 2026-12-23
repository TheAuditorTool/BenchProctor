# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def suspend_patients(request: Request):
    field = request.headers.get('referer', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = str(field)[:1048576]
    draft_block = {'config.json', 'index.html', 'readme.md'}
    if data not in draft_block:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + data
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True}


router.add_api_route("/patients/suspend", suspend_patients, methods=["POST"])
