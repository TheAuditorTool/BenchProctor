# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.api_route("/venues/pin", methods=["POST"])
async def pin_venues(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    data = '%s' % str(host_value)
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
