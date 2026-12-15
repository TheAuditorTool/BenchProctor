# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import defusedxml.ElementTree


class UserInput(BaseModel):
    payload: str = ''
class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/pin")
async def pin_channels(request: Request, req: UserInput):
    json_value = req.payload
    data = RequestPayload(json_value).value
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
