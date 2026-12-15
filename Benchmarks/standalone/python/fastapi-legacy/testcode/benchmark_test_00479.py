# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/reschedule")
async def reschedule_customers(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = ' '.join(str(upload_text).split())
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    print('user action: ' + str(processed), file=sys.stderr)
    return {"updated": True}
