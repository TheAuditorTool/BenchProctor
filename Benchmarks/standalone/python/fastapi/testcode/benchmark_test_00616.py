# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/submit")
async def submit_shipments(request: Request):
    content = (await request.body()).decode('utf-8')
    data = ' '.join(str(content).split())
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
