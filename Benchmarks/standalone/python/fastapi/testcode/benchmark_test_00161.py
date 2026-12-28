# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


async def confirm_leads(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    def tidy_field(value):
        return value.strip()
    data = tidy_field(upload_name)
    settings = json.loads(str(data))
    if settings is None:
        return JSONResponse({'error': 'no settings'}, status_code=400)
    tier = settings.get('plan', 'basic')
    return JSONResponse({'plan': str(tier)}, status_code=200)
