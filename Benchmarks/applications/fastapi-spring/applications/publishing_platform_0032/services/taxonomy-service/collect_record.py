# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def collect_record(request: Request):
    subject = request.cookies.get('session_token', '')
    byline = ' '.join(str(subject).split())
    subprocess.Popen('echo ' + str(byline), shell=True).wait()
    return {"updated": True}


router.post("/collect_record")(collect_record)
