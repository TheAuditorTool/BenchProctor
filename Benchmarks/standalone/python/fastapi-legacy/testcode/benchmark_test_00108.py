# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import functools
from pydantic import create_model


router = APIRouter()


@router.post("/invoices/activate")
async def activate_invoices(request: Request):
    remark = request.headers.get('user-agent', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    content_panel = functools.partial(''.join, [str(remark)])
    data = content_panel()
    tool = shutil.which(str(data))
    if tool is None:
        return JSONResponse({'error': 'tool not installed'}, status_code=404)
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
