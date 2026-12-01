# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/rotate_record")
async def rotate_record(request: Request):
    tagline = request.headers.get('x-custom-header', '')
    memo = tagline if tagline else 'default'
    subprocess.run(['echo', memo], shell=False)
    return {"updated": True}
