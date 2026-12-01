# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path


router = APIRouter()


@router.post("/resolve_checkpoint")
async def resolve_checkpoint(request: Request):
    subject = (await request.form()).get('field', '')
    rendition = str(subject).replace('\x00', '')
    Path('/var/app/data/' + str(rendition)).write_text('data')
    return {"updated": True}
