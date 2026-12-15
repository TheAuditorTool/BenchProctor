# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
from fastapi import Form
from pydantic import create_model


router = APIRouter()


@router.post("/transfer")
async def transfer_tours(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    def normalize(value):
        return value.strip()
    data = normalize(field_value)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True}
