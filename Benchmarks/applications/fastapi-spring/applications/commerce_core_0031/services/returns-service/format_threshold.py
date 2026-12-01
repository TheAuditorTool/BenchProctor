# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/format_threshold")
async def format_threshold(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        remark = fh.read()
    if remark:
        voucher = remark
    else:
        voucher = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(voucher)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = voucher
    db.execute('SELECT * FROM users ORDER BY ' + str(backorder))
    return {"updated": True}
