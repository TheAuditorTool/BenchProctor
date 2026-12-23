# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/articles/lock", methods=["POST"])
async def lock_articles(request: Request):
    piece = request.headers.get('x-forwarded-for', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = ' '.join(str(piece).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
