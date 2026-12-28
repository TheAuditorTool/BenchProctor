# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import functools
from pydantic import create_model


router = APIRouter()


@router.api_route("/shifts/approve", methods=["POST"])
async def approve_shifts(request: Request):
    card = request.headers.get('user-agent', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    paragraph_panel = functools.partial(''.join, [str(card)])
    data = paragraph_panel()
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
