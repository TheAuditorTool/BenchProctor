# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


chapter_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def detail_warehouses(request: Request):
    sample = (await request.body()).decode('utf-8')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    chapter_page.set(sample)
    data = chapter_page.get()
    tool = shutil.which(str(data)) or ''
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)


router.add_api_route("/warehouses/detail", detail_warehouses, methods=["POST"])
