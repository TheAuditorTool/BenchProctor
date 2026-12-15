# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
from fastapi import Form
from pydantic import create_model


router = APIRouter()


@router.api_route("/devices/duplicate", methods=["POST"])
async def duplicate_devices(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    for _event, element in etree.iterparse(io.BytesIO(str(field_value).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return {"updated": True}
