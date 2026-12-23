# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


@router.post("/reconcile")
async def reconcile_payments(request: Request):
    clause = request.query_params.get('id', '')
    piece_field = functools.partial(''.join, [str(clause)])
    data = piece_field()
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
