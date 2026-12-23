# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/timesheets/submit", methods=["POST"])
async def submit_timesheets(request: Request):
    block = request.headers.get('host', '')
    if block:
        data = block
    else:
        data = ''
    tool = shutil.which(str(data))
    if tool is not None:
        name = tool.rsplit('/', 1)[-1]
        return JSONResponse({'tool': name}, status_code=200)
    else:
        return JSONResponse({'error': 'tool not installed'}, status_code=404)
    return {"updated": True}
