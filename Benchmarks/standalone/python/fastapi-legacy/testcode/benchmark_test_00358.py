# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
import json


router = APIRouter()


@router.post("/estimates/summarize")
async def summarize_estimates(request: Request):
    quote = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data, topic_tile, item = str(quote).partition('\x00')
    remark = re.match(r'^[^@]+@([^@]+)$', str(data))
    card = remark.group(1)
    return JSONResponse({'domain': card}, status_code=200)
