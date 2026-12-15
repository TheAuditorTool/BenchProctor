# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/lock")
async def lock_quotes(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    parts = str(header_value).split(',')
    data = ' '.join(parts)
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}
