# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import BLAKE2b
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


@router.api_route("/prescriptions/hold", methods=["POST"])
async def hold_prescriptions(request: Request):
    posting = request.query_params.get('id', '')
    passage_column = functools.partial(''.join, [str(posting)])
    data = passage_column()
    digest = BLAKE2b.new(data=str(data).encode(), digest_bits=256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
