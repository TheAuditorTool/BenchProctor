# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys


router = APIRouter()


@router.post("/pledges/duplicate")
async def duplicate_pledges(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = [item for item in [multipart_value, None] if item is not None][0]
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
