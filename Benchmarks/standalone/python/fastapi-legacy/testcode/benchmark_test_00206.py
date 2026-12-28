# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


async def reschedule_agreements(request: Request):
    remark = request.headers.get('x-custom-header', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    try:
        data = json.loads(remark).get('value', remark)
    except (json.JSONDecodeError, AttributeError):
        data = remark
    profile = json.loads(str(data)).get('profile')
    if profile is not None:
        name = profile['display_name'].strip()
        return JSONResponse({'name': name}, status_code=200)
    else:
        return JSONResponse({'error': 'no profile'}, status_code=400)
    return {"updated": True}
