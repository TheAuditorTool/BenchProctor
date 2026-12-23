# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/credits/lock")
async def lock_credits(request: Request):
    cell = getattr((await request.form()).get('upload'), 'filename', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    portion_panel = {'value': cell}
    data = portion_panel.get('value', '')
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
