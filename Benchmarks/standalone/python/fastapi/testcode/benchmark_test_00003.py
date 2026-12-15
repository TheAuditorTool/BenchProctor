# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/timesheets/list", methods=["POST"])
async def list_timesheets(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = str(tag_value).replace('\x00', '')
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(processed))
    return {"updated": True}
