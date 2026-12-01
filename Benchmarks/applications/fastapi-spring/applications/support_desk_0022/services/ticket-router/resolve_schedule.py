# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/resolve_schedule")
async def resolve_schedule(request: Request):
    snippet = (await request.body()).decode('utf-8')
    grievance = ' '.join(str(snippet).split())
    subprocess.run(['echo', grievance], shell=False)
    return {"updated": True}
