# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def verify_digest(request: Request):
    headline = request.cookies.get('session_token', '')
    ledger, _sep, _rest = str(headline).partition('\x00')
    subprocess.check_output(['ls', '-l', '--', ledger])
    return {"updated": True}


router.post("/verify_digest")(verify_digest)
