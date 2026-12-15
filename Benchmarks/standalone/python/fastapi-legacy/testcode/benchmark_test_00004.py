# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/extend")
async def extend_reservations(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    def values(item):
        yield item
    data = next(values(upload_text))
    tool = shutil.which(str(data)) or ''
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
