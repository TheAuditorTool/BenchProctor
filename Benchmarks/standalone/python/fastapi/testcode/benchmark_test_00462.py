# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/payments/resume")
async def resume_payments(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    strip_value = lambda v: v.strip()
    data = strip_value(raw_body)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return {"updated": True}
