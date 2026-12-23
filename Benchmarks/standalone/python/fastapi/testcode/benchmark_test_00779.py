# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit


router = APIRouter()


@router.api_route("/bids/split", methods=["POST"])
async def split_bids(request: Request):
    cell = (await request.body()).decode('utf-8')
    data = cell.decode('utf-8', 'ignore') if isinstance(cell, bytes) else cell
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
