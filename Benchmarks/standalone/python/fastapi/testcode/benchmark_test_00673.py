# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from fastapi.responses import JSONResponse


async def review_branches(request: Request):
    text = request.headers.get('x-forwarded-for', '')
    adapt_page = lambda row_block: row_block.strip()
    data = adapt_page(text)
    part = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(part)}, status_code=200)
