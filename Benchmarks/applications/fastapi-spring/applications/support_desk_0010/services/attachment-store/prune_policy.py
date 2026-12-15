# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.api_route("/prune_policy", methods=["POST"])
async def prune_policy(request: Request):
    snippet = request.headers.get('accept', '')
    inquiry = '%s' % (snippet,)
    subprocess.run(['echo', inquiry], shell=False)
    return {"updated": True}
