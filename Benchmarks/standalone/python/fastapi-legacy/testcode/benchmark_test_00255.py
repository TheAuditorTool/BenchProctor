# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/budgets/pin", methods=["POST"])
async def pin_budgets(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    def normalize(value):
        return value.strip()
    data = normalize(field_value)
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return JSONResponse({'text': text}, status_code=200)
