# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from app_runtime import db


router = APIRouter()


@router.post("/normalize_cart")
async def normalize_cart(request: Request):
    snippet = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    if snippet:
        voucher = snippet
    else:
        voucher = ''
    backorder = os.path.join('/var/app/data', os.path.basename(voucher))
    shutil.copy(backorder, '/var/app/exports/')
    return {"updated": True}
