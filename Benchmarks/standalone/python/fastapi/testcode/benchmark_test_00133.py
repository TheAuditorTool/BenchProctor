# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import defusedxml.ElementTree
from pydantic import BaseModel


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/tickets/unlock")
async def unlock_tickets(request: Request, req: UserInput):
    json_value = req.payload
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(json_value).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return {"updated": True}
