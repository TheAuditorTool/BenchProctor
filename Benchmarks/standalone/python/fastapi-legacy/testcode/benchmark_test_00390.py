# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
from pydantic import BaseModel


class FolioStrip(BaseModel):
    payload: str = ''

router = APIRouter()


async def transfer_coupons(request: Request, req: FolioStrip):
    chunk = req.payload
    text_item = 'json' if str(chunk).lstrip().startswith('{') else 'text'
    match text_item:
        case 'json':
            data = str(chunk).strip()
        case _:
            data = str(chunk)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return {"updated": True}


router.add_api_route("/coupons/transfer", transfer_coupons, methods=["POST"])
