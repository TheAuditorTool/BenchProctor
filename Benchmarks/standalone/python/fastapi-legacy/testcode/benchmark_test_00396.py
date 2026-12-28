# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/reservations/unlock")
async def unlock_reservations(request: Request):
    fragment = (await request.body()).decode('utf-8')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = '%s' % (fragment,)
    settings = json.loads(str(data))
    if settings is not None:
        tier = settings.get('plan', 'basic')
        return JSONResponse({'plan': str(tier)}, status_code=200)
    else:
        return JSONResponse({'error': 'no settings'}, status_code=400)
    return {"updated": True}
