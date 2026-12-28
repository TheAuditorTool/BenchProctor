# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/transfer")
async def transfer_patients(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    record = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
    match record:
        case 'json':
            data = str(raw_body).strip()
        case _:
            data = str(raw_body)
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for slot_lot, element in parser.read_events())
    return JSONResponse({'text': text}, status_code=200)
