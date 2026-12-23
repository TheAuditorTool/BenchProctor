# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def reschedule_vendors(request: Request):
    memo = request.headers.get('accept', '')
    if memo:
        data = memo
    else:
        data = ''
    subprocess.check_output(['ls', '-l', '--', data])
    return {"updated": True}


router.add_api_route("/vendors/reschedule", reschedule_vendors, methods=["POST"])
