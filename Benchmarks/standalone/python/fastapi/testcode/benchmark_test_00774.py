# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.post("/merge")
async def merge_milestones(request: Request):
    fragment = request.headers.get('authorization', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = str(fragment)[:1048576]
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session.update({'data': str(data)})
    return {"updated": True}
