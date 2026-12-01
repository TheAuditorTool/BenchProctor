# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/audit_order")
async def audit_order(request: Request):
    transcript = (await request.form()).get('field', '')
    reader = make_reader(transcript)
    voucher = reader()
    return HTMLResponse('<div>' + str(voucher) + '</div>')
