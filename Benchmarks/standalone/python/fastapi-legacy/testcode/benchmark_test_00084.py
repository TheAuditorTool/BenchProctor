# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/milestones/detail")
async def detail_milestones(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data, _sep, _rest = str(header_value).partition('\x00')
    subprocess.check_output(['ls', '-l', '--', data])
    return {"updated": True}
