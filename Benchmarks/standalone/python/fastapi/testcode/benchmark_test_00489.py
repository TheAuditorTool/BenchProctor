# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/finalize")
async def finalize_donations(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = str(upload_name).replace('\x00', '')
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)
