# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/verify_header")
async def verify_header(request: Request):
    preface = (await request.body()).decode('utf-8')
    backorder, _sep, _rest = str(preface).partition('\x00')
    os.system('echo ' + str(backorder))
    return {"updated": True}
