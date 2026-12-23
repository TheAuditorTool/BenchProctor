# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/collect_checkpoint")
async def collect_checkpoint(request: Request):
    preface = request.headers.get('accept', '')
    bulletin = preface if preface else 'default'
    subprocess.Popen(['ls', '-l', '--', bulletin], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}
