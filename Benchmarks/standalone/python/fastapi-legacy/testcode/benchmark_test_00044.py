# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pydantic import create_model


router = APIRouter()


async def approve_donations(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    try:
        data = json.loads(tag_value).get('value', tag_value)
    except (json.JSONDecodeError, AttributeError):
        data = tag_value
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    request.session.update({'data': str(processed)})
    return {"updated": True}


router.add_api_route("/donations/approve", approve_donations, methods=["POST"])
