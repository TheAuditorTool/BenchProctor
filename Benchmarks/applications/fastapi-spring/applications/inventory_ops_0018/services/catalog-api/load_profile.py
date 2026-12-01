# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/load_profile")
async def load_profile(request: Request):
    transcript = (await request.form()).get('multipart_field', '')
    def normalize(value):
        return value.strip()
    backorder = normalize(transcript)
    os.unlink('/var/app/data/' + str(backorder))
    return {"updated": True}
