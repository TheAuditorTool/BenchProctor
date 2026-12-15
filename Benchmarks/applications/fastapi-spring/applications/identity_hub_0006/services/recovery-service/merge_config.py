# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/merge_config")
async def merge_config(request: Request):
    excerpt = request.headers.get('authorization', '')
    persona = excerpt if excerpt else 'default'
    subprocess.Popen('echo ' + str(persona), shell=True).wait()
    return {"updated": True}
