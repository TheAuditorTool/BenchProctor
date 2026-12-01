# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml


router = APIRouter()


@router.post("/collect_threshold")
async def collect_threshold(request: Request):
    synopsis = request.headers.get('origin', '')
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    citation = ','.join(parts)
    yaml.load(citation, Loader=yaml.UnsafeLoader)
    return {"updated": True}
