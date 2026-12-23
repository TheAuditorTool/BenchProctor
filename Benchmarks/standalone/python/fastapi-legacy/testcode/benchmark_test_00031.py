# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/benefits/reopen", methods=["POST"])
async def reopen_benefits(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = ','.join(map(str.strip, str(upload_text).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
