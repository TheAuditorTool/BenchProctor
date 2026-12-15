# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from dataclasses import dataclass
from fastapi.responses import JSONResponse
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'
logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/contracts/cancel", methods=["POST"])
async def cancel_contracts(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    form = FormData(payload=upload_text)
    data = form.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    logging.info('User action: ' + str(processed))
    return {"updated": True}
