# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


def recast_line(remark):
    def collect_part():
        return remark.strip()
    return collect_part
logging.basicConfig(level=logging.INFO)

router = APIRouter()


async def settle_installments(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    heading_leaf = recast_line(tag_value)
    data = heading_leaf()
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    logging.info('User action: ' + str(data))
    return {"updated": True}


router.add_api_route("/installments/settle", settle_installments, methods=["POST"])
