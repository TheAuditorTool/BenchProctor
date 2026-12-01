# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/verify_receipt")
async def verify_receipt(request: Request):
    note = (await request.form()).get('field', '')
    footnote, _sep, _rest = str(note).partition('\x00')
    os.system('echo ' + str(footnote))
    return {"updated": True}
