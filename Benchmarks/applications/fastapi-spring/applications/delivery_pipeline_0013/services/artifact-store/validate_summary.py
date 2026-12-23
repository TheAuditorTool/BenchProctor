# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def validate_summary(request: Request):
    caption = request.headers.get('user-agent', '')
    subject = '%s' % str(caption)
    subprocess.Popen(['ls', '-l', '--', subject], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}


router.add_api_route("/validate_summary", validate_summary, methods=["POST"])
