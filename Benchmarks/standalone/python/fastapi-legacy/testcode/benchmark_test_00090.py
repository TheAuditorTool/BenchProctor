# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
import defusedxml.ElementTree
from pydantic import BaseModel
import re


class UserInput(BaseModel):
    payload: str = ''

async def rank_receipts(request: Request, req: UserInput):
    json_value = req.payload
    data = re.fullmatch(r'(.*)', str(json_value), re.DOTALL).group(1)
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return {"updated": True}
