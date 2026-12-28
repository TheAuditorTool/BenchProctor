# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/trips/cancel")
async def cancel_trips(request: Request):
    listing = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", listing):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (listing,))
    return {"updated": True}
