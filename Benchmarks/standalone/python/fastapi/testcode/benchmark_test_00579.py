# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import BLAKE2b
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/collections/cancel")
async def cancel_collections(request: Request):
    quote = request.headers.get('accept', '')
    item_tile = 'json' if str(quote).lstrip().startswith('{') else 'text'
    match item_tile:
        case 'json':
            data = str(quote).strip()
        case _:
            data = str(quote)
    digest = BLAKE2b.new(data=str(data).encode(), digest_bits=256).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
