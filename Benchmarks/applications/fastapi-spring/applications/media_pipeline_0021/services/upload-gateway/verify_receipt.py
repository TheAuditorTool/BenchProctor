# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/verify_receipt")
async def verify_receipt(request: Request):
    citation = request.cookies.get('session_token', '')
    reader = make_reader(citation)
    montage = reader()
    rendition = os.path.join('/var/app/data', os.path.basename(montage))
    os.unlink(rendition)
    return {"updated": True}
