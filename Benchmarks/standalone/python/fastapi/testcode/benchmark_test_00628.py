# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def transfer_surveys(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = str(raw_body).replace('\x00', '')
    logging.info('User action: ' + str(data))
    return {"updated": True}


router.add_api_route("/surveys/transfer", transfer_surveys, methods=["POST"])
