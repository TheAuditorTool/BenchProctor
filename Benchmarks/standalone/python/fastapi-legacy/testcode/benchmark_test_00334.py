# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


async def duplicate_dispatches(request: Request):
    block = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    column_block = json.loads(str(block))
    chunk = column_block.get('plan', 'basic')
    return JSONResponse({'plan': str(chunk)}, status_code=200)


router.add_api_route("/dispatches/duplicate", duplicate_dispatches, methods=["POST"])
