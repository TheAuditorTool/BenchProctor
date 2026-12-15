# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def summarize_kits(request: Request, req: UserInput):
    json_value = req.payload
    options = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = options['value']
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return JSONResponse({'text': text}, status_code=200)


router.add_api_route("/kits/summarize", summarize_kits, methods=["POST"])
