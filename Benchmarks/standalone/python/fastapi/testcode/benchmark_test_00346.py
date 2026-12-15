# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
import contextvars


class UserInput(BaseModel):
    payload: str = ''
_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def rate_trainings(request: Request, req: UserInput):
    json_value = req.payload
    _request_value.set(json_value)
    data = _request_value.get()
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JSONResponse({'text': text}, status_code=200)
