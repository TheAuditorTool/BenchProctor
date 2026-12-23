# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/fleets/schedule")
async def schedule_fleets(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    match {'value': multipart_value}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
