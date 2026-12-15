# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/receipts/submit")
async def submit_receipts(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    options = {'value': '', 'mode': 'plain'} | {'value': upload_name}
    data = options['value']
    logging.info('User action: ' + str(data))
    return {"updated": True}
