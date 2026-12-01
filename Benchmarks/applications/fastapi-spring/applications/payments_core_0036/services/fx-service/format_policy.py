# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/format_policy")
async def format_policy(request: Request):
    tagline = request.headers.get('referer', '')
    reader = make_reader(tagline)
    ledger = reader()
    subprocess.run(['echo', ledger], shell=False)
    return {"updated": True}
