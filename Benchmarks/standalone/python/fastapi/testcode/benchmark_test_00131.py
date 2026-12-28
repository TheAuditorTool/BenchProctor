# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/courses/hold", methods=["POST"])
async def hold_courses(request: Request):
    tile = request.headers.get('x-forwarded-host', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    sample_block = []
    for block_slip in str(tile).split(','):
        sample_block.append(block_slip.strip())
    data = ','.join(sample_block)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
