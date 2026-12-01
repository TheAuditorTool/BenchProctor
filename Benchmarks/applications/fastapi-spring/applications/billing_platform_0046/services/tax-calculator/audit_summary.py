# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/audit_summary")
async def audit_summary(request: Request):
    remark = (await request.body()).decode('utf-8')
    reader = make_reader(remark)
    remittance = reader()
    return HTMLResponse('<div>' + str(remittance) + '</div>')
