# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/plans/create")
async def create_plans(request: Request):
    portion = request.headers.get('user-agent', '')
    data = portion if portion else 'default'
    subprocess.run(['echo', data], shell=False)
    return {"updated": True}
