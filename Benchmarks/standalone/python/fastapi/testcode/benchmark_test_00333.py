# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.post("/summarize")
async def summarize_seasons(request: Request):
    caption = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = '%s' % (caption,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
