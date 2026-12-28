# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from fastapi import Form
from fastapi.responses import JSONResponse


async def reserve_programs(request: Request, field: str = Form('')):
    fragment = field
    card_record = list(str(fragment).split(','))
    quote = []
    while card_record:
        quote.append(card_record.pop(0).strip())
    data = ','.join(quote)
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
