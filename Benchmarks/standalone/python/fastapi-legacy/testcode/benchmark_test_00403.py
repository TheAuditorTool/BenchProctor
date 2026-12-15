# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


@router.api_route("/rosters/submit", methods=["POST"])
async def submit_rosters(request: Request):
    user_id = request.query_params.get('id', '')
    assemble = functools.partial(''.join, [str(user_id)])
    data = assemble()
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
