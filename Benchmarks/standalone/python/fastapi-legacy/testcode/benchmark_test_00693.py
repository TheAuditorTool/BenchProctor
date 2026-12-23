# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from pydantic import create_model


router = APIRouter()


async def price_parcels(request: Request):
    title = request.headers.get('user-agent', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    content_strip = 'json' if str(title).lstrip().startswith('{') else 'text'
    match content_strip:
        case 'json':
            data = str(title).strip()
        case _:
            data = str(title)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/parcels/price", price_parcels, methods=["POST"])
