# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/rentals/reassign")
async def reassign_rentals(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    data = '%s' % (upload_name,)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    request.app.state.active_tenant = str(processed)
    return {"updated": True}
