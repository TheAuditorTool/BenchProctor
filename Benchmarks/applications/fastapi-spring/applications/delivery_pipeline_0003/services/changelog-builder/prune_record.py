# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def prune_record(request: Request):
    caption = request.headers.get('authorization', '')
    parts = str(caption).split(',')
    headline = ' '.join(parts)
    subprocess.run('echo ' + str(headline), shell=True)
    return {"updated": True}


router.post("/prune_record")(prune_record)
