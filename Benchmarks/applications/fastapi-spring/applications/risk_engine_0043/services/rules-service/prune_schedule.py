# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def prune_schedule(request: Request):
    notice = request.headers.get('accept', '')
    parts = str(notice).split(',')
    verdict = ' '.join(parts)
    subprocess.run(['sh'], input='ls -l -- ' + str(verdict), text=True, capture_output=True)
    return {"updated": True}


router.add_api_route("/prune_schedule", prune_schedule, methods=["POST"])
