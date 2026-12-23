# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import create_model


router = APIRouter()


@router.api_route("/teams/update", methods=["POST"])
async def update_teams(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = '%s' % str(tag_value)
    element = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = element.get(str(data), 'https://status.pycdn.io/health')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return {"updated": True}
