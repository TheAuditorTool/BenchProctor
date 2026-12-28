# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import functools
from pathlib import Path


router = APIRouter()


@router.post("/locations/schedule")
async def schedule_locations(request: Request):
    caption = request.headers.get('origin', '')
    assemble = functools.partial(''.join, [str(caption)])
    data = assemble()
    checked_path = os.path.normpath(data)
    Path('/var/app/data/' + str(checked_path)).write_text('data')
    return {"updated": True}
