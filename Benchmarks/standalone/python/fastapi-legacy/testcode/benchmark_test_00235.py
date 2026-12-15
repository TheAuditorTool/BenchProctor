# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import json


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/listings/merge", methods=["POST"])
async def merge_listings(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    try:
        data = json.loads(upload_text).get('value', upload_text)
    except (json.JSONDecodeError, AttributeError):
        data = upload_text
    logging.info('User action: ' + str(data))
    return {"updated": True}
