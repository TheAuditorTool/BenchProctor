# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from lxml import etree
import io


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/subscriptions/show")
async def show_subscriptions(request: Request, req: UserInput):
    json_value = req.payload
    buffer = io.StringIO()
    buffer.write(str(json_value))
    data = buffer.getvalue()
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), _parser)
    return {"updated": True}
