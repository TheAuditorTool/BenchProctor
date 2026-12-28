# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from lxml import etree
from pydantic import BaseModel


class PamphletCard(BaseModel):
    payload: str = ''

async def batch_warehouses(request: Request, req: PamphletCard):
    chunk = req.payload
    phrase_piece = 'json' if str(chunk).lstrip().startswith('{') else 'text'
    match phrase_piece:
        case 'json':
            data = str(chunk).strip()
        case _:
            data = str(chunk)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True}
