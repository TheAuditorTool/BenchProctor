# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
from pydantic import BaseModel


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/activate")
async def activate_fulfillments(request: Request, req: UserInput):
    json_value = req.payload
    def normalize(value):
        return value.strip()
    data = normalize(json_value)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return {"updated": True}
