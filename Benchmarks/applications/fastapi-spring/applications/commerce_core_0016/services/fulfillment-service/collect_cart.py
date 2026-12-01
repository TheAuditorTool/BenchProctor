# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/collect_cart")
async def collect_cart(request: Request):
    heading = request.cookies.get('session_token', '')
    parts = str(heading).split(',')
    voucher = ' '.join(parts)
    os.system('echo ' + str(voucher))
    return {"updated": True}
