# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/vouchers/publish")
async def publish_vouchers(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = re.fullmatch(r'(.*)', str(upload_text), re.DOTALL).group(1)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is not None:
        domain = match.group(1)
        return JSONResponse({'domain': domain}, status_code=200)
    else:
        return JSONResponse({'error': 'not an email address'}, status_code=400)
    return {"updated": True}
