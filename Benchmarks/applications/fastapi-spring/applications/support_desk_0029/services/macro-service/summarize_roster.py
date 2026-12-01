# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path


router = APIRouter()


@router.post("/summarize_roster")
async def summarize_roster(request: Request):
    transcript = (await request.form()).get('multipart_field', '')
    parts = str(transcript).split(',')
    inquiry = ' '.join(parts)
    Path('/var/app/data/' + str(inquiry)).write_text('data')
    return {"updated": True}
