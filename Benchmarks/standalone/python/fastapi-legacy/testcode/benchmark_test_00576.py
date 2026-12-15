# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/memberships/create", methods=["POST"])
async def create_memberships(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    _coerced = 'true' if str(tag_value).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return {"updated": True}
