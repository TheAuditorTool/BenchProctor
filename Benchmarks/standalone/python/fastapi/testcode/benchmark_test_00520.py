# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.api_route("/pickups/close", methods=["POST"])
async def close_pickups(request: Request):
    title = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    if title:
        data = title
    else:
        data = ''
    subprocess.check_output(['ls', '-l', '--', data])
    return {"updated": True}
