# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/leads/schedule", methods=["POST"])
async def schedule_leads(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    if multipart_value:
        data = multipart_value
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}
