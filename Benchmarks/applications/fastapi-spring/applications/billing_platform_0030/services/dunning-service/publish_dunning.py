# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


async def publish_dunning(request: Request):
    snippet = request.headers.get('x-custom-header', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    arrears = snippet if snippet else 'default'
    subprocess.Popen('echo ' + str(arrears), shell=True).wait()
    return {"updated": True}


router.add_api_route("/publish_dunning", publish_dunning, methods=["POST"])
