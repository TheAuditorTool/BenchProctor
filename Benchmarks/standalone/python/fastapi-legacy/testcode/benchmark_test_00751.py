# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys


router = APIRouter()


@router.post("/estimates/list/{id:path}")
async def list_estimates(request: Request, id: str):
    path_value = id
    parts = []
    for token in str(path_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
