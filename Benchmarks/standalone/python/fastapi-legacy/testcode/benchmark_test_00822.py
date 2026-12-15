# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from lxml import etree
import re
from pydantic import create_model


router = APIRouter()


@router.post("/batches/submit")
async def submit_batches(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = re.fullmatch(r'(.*)', str(field_value), re.DOTALL).group(1)
    _parser = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), _parser)
    return {"updated": True}
