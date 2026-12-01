# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from app_runtime import db


router = APIRouter()


@router.post("/audit_manifest")
async def audit_manifest(request: Request):
    paragraph = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    if paragraph:
        arrears = paragraph
    else:
        arrears = ''
    os.unlink('/var/app/data/' + str(arrears))
    return {"updated": True}
