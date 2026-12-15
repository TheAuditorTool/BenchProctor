# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/format_window/{id:path}")
async def format_window(request: Request, id: str):
    caption = request.path_params.get('id', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    remittance = '%s' % (caption,)
    subprocess.run(['sh'], input='ls -l -- ' + str(remittance), text=True, capture_output=True)
    return {"updated": True}
