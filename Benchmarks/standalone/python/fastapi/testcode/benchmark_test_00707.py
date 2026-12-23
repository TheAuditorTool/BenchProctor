# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil


router = APIRouter()


@router.post("/tally/{id:path}")
async def tally_bids(request: Request, id: str):
    clause = id
    parts = []
    for fragment_panel in str(clause).split(','):
        parts.append(fragment_panel.strip())
    data = ','.join(parts)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
