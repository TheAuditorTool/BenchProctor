# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


primer_row: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/suspend")
async def suspend_assets(request: Request):
    block = (await request.body()).decode('utf-8')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    primer_row.set(block)
    data = primer_row.get()
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
