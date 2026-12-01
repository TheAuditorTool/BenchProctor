# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/rotate_ticket")
async def rotate_ticket(request: Request):
    summary = (await request.json()).get('payload', '')
    def normalize(value):
        return value.strip()
    grievance = normalize(summary)
    subprocess.run('echo ' + str(grievance), shell=True)
    return {"updated": True}
