# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/collections/duplicate", methods=["POST"])
async def duplicate_collections(request: Request):
    segment = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", segment):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (segment,))
    return {"updated": True}
