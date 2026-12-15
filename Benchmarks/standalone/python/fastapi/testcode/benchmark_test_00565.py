# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.api_route("/kits/suspend", methods=["POST"])
async def suspend_kits(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = '%s' % (header_value,)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
