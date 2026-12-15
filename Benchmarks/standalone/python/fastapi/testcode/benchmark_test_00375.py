# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.api_route("/refunds/extend", methods=["POST"])
async def extend_refunds(request: Request):
    ua_value = request.headers.get('user-agent', '')
    data = '%s' % str(ua_value)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
