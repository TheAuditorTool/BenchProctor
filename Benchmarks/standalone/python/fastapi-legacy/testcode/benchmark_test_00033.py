# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


@router.post("/rank")
async def rank_pledges(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    assemble = functools.partial(''.join, [str(tag_value)])
    data = assemble()
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
