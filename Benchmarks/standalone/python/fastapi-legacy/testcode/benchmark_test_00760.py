# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.api_route("/timesheets/publish", methods=["POST"])
async def publish_timesheets(request: Request):
    panel = request.headers.get('host', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    notice_unit = {'value': '', 'mode': 'plain'} | {'value': panel}
    data = notice_unit['value']
    element = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = element.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
