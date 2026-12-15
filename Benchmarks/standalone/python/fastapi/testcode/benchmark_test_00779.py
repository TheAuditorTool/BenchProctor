# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from pydantic import create_model


router = APIRouter()


@router.post("/cancel")
async def cancel_pickups(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    fields = {'value': tag_header}
    data = fields.get('value', '')
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
