# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/approve")
async def approve_tasks(request: Request):
    note = (await request.body()).decode('utf-8')
    data = note.decode('utf-8', 'ignore') if isinstance(note, bytes) else note
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
