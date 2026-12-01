# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/load_statement")
async def load_statement(request: Request):
    remark = request.headers.get('referer', '')
    strip_value = lambda v: v.strip()
    remittance = strip_value(remark)
    subprocess.run(['echo', remittance], shell=False)
    return {"updated": True}
