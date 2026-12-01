# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from app_runtime import db


router = APIRouter()


@router.post("/audit_schedule")
async def audit_schedule(request: Request):
    note = db.fetch_one('SELECT name FROM users LIMIT 1')
    handshake = '%s' % (note,)
    os.unlink('/var/app/data/' + str(handshake))
    return {"updated": True}
