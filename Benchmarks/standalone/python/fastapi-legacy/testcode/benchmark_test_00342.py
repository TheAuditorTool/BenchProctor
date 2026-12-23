# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import subprocess
from pydantic import create_model


router = APIRouter()


async def extend_plans(request: Request):
    requested = request.query_params.get('reviewer', 'daemon')
    requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    strip = request.headers.get('x-custom-header', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = str(strip).replace('\x00', '')
    os.popen('ls -l -- ' + str(data)).read()
    return {"updated": True, "reviewer": requested}


router.add_api_route("/plans/extend", extend_plans, methods=["POST"])
