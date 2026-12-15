# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import defusedxml.ElementTree


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def assign_venues(request: Request, req: UserInput):
    json_value = req.payload
    options = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = options['value']
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JSONResponse({'text': text}, status_code=200)


router.add_api_route("/venues/assign", assign_venues, methods=["POST"])
