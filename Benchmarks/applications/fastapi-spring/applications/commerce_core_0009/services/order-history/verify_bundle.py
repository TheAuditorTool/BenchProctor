# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/verify_bundle")
async def verify_bundle(request: Request):
    paragraph = request.headers.get('host', '')
    if paragraph:
        backorder = paragraph
    else:
        backorder = ''
    os.unlink('/var/app/data/' + str(backorder))
    return {"updated": True}
