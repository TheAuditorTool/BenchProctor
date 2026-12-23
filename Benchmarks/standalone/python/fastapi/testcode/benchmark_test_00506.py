# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/menus/batch")
async def batch_menus(request: Request):
    listing = (await request.body()).decode('utf-8')
    data = listing.decode('utf-8', 'ignore') if isinstance(listing, bytes) else listing
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
