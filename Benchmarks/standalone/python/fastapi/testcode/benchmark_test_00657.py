# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import defusedxml.ElementTree
from pydantic import BaseModel


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def extend_contracts(request: Request, req: UserInput):
    json_value = req.payload
    fields = {'value': json_value}
    data = fields.get('value', '')
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return {"updated": True}


router.add_api_route("/contracts/extend", extend_contracts, methods=["POST"])
