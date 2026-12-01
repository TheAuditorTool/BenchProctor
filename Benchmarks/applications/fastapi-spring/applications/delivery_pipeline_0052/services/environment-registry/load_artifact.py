# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path


router = APIRouter()


@router.post("/load_artifact")
async def load_artifact(request: Request):
    synopsis = request.headers.get('host', '')
    kind = 'json' if str(synopsis).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            citation = str(synopsis).strip()
        case _:
            citation = str(synopsis)
    Path('/var/app/data/' + str(citation)).write_text('data')
    return {"updated": True}
