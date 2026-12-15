# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path


router = APIRouter()


@router.post("/reservations/track")
async def track_reservations(request: Request):
    origin_value = request.headers.get('origin', '')
    data = '%s' % (origin_value,)
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True}
