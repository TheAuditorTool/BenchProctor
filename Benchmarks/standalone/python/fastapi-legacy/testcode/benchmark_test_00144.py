# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def publish_milestones(request: Request):
    accept_value = request.headers.get('accept', '')
    data = accept_value if accept_value else 'default'
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}


router.add_api_route("/milestones/publish", publish_milestones, methods=["POST"])
