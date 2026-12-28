# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/prune_window")
async def prune_window(request: Request):
    subject = getattr((await request.form()).get('doc'), 'filename', '')
    montage = str(subject).replace('\x00', '')
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(montage))
    return {"updated": True}
