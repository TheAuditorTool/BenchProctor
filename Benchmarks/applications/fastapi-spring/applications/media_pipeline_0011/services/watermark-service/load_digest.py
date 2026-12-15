# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


async def load_digest(request: Request):
    memo = os.environ.get('MEDIA_INPUT_0011', '')
    rendition = ' '.join(str(memo).split())
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', rendition)
    return {"updated": True}


router.add_api_route("/load_digest", load_digest, methods=["POST"])
