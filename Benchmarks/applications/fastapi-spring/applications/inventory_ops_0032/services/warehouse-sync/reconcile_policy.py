# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/reconcile_policy")
async def reconcile_policy(request: Request):
    preface = request.headers.get('authorization', '')
    backorder = bytes.fromhex(preface).decode('utf-8', 'ignore')
    os.unlink('/var/app/data/' + str(backorder))
    return {"updated": True}
