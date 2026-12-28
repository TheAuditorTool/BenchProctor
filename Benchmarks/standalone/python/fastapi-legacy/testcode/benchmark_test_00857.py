# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/publish")
async def publish_seasons(request: Request, field: str = Form('')):
    content = field
    digest = MD4.new(str(content).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
