# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path


router = APIRouter()


@router.post("/normalize_metric")
async def normalize_metric(request: Request):
    memo = request.headers.get('user-agent', '')
    parts = str(memo).split(',')
    cohort = ' '.join(parts)
    Path('/var/app/data/' + str(cohort)).write_text('data')
    return {"updated": True}
