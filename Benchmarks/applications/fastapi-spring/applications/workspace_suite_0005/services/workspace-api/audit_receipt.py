# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path


router = APIRouter()


@router.post("/audit_receipt")
async def audit_receipt(request: Request):
    citation = request.headers.get('authorization', '')
    snippet = f'{citation!s}'
    Path('/var/app/data/' + str(snippet)).write_text('data')
    return {"updated": True}
