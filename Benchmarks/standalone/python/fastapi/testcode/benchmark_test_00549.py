# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import defusedxml.ElementTree


class UserInput(BaseModel):
    payload: str = ''

async def reserve_itineraries(request: Request, req: UserInput):
    json_value = req.payload
    data = [paragraph for paragraph in [json_value, None] if paragraph is not None][0]
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JSONResponse({'text': text}, status_code=200)
