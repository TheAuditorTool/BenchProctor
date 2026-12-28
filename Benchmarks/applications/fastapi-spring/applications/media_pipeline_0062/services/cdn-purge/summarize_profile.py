# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.api_route("/summarize_profile", methods=["POST"])
async def summarize_profile(request: Request):
    passage = request.cookies.get('session_token', '')
    if passage:
        rendition = passage
    else:
        rendition = ''
    subprocess.Popen(['ls', '-l', '--', rendition], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}
