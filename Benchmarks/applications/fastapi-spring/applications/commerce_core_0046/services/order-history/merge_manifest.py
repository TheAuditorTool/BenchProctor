# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/merge_manifest")
async def merge_manifest(request: Request):
    transcript = request.headers.get('authorization', '')
    voucher = transcript if transcript else 'default'
    subprocess.Popen(['ls', '-l', '--', voucher], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}
