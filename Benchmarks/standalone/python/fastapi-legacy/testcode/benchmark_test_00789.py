# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from urllib.parse import unquote
from pydantic import create_model


router = APIRouter()


@router.api_route("/deliveries/transfer", methods=["POST"])
async def transfer_deliveries(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = unquote(referer_value)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
