# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


async def merge_manifest(request: Request):
    excerpt = request.headers.get('x-custom-header', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    if excerpt:
        summary = excerpt
    else:
        summary = ''
    subprocess.Popen('echo ' + str(summary), shell=True).wait()
    return {"updated": True}


router.add_api_route("/merge_manifest", merge_manifest, methods=["POST"])
