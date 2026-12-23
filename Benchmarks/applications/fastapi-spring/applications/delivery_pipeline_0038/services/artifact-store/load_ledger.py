# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def load_ledger(request: Request):
    heading = request.cookies.get('session_token', '')
    transcript = '%s' % str(heading)
    subprocess.run(['echo', transcript], shell=False)
    return {"updated": True}


router.post("/load_ledger")(load_ledger)
