# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/quotes/split", methods=["POST"])
async def split_quotes(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    try:
        data = json.loads(tag_header).get('value', tag_header)
    except (json.JSONDecodeError, AttributeError):
        data = tag_header
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
