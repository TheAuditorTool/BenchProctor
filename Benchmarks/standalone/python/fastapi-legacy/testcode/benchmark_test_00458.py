# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/ratings/estimate", methods=["POST"])
async def estimate_ratings(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = str(upload_text).replace('\x00', '')
    logging.info('User action: ' + str(data))
    return {"updated": True}
