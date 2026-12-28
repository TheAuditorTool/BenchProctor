# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse


async def resume_trips(request: Request):
    row = request.headers.get('accept', '')
    caption_strip = 'json' if str(row).lstrip().startswith('{') else 'text'
    match caption_strip:
        case 'json':
            data = str(row).strip()
        case _:
            data = str(row)
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
