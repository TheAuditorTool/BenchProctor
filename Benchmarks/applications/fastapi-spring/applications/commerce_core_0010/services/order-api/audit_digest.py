# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/audit_digest")
async def audit_digest(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        transcript = fh.read()
    reader = make_reader(transcript)
    voucher = reader()
    db.execute("SELECT * FROM users WHERE id = '" + str(voucher) + "'")
    return {"updated": True}
