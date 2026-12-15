# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.api_route("/lessons/reconcile", methods=["POST"])
async def reconcile_lessons(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    data = ','.join(map(str.strip, str(auth_header).split(',')))
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    request.session.update({'data': str(processed)})
    return {"updated": True}
