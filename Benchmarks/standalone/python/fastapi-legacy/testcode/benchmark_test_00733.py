# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.api_route("/seasons/notify", methods=["POST"])
async def notify_seasons(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    data = '{}'.format(host_value)
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}
