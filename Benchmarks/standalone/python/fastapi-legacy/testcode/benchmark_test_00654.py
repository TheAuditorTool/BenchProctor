# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/claims/plan")
async def plan_claims(request: Request):
    excerpt = (await request.form()).get('multipart_field', '')
    quote_record = list(str(excerpt).split(','))
    item = []
    while quote_record:
        item.append(quote_record.pop(0).strip())
    data = ','.join(item)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}
