# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/reserve")
async def reserve_forecasts(request: Request):
    memo = request.query_params.get('id', '')
    text_line = io.StringIO()
    text_line.write(str(memo))
    data = text_line.getvalue()
    tool = shutil.which(str(data)) or ''
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
