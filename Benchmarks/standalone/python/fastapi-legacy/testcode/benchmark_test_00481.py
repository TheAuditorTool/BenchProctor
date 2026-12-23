# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/facilities/prioritize", methods=["POST"])
async def prioritize_facilities(request: Request):
    note = (await request.body()).decode('utf-8')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(note).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return JSONResponse({'text': text}, status_code=200)
