# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def build_header(request: Request):
    memo = (request.headers.getlist('x-tag') or [''])[0]
    def normalize(value):
        return value.strip()
    remittance = normalize(memo)
    subprocess.check_output(['ls', '-l', '--', remittance])
    return {"updated": True}


router.post("/build_header")(build_header)
