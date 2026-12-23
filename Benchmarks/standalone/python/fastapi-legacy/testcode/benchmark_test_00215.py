# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
import base64
import pickle


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/activate")
async def activate_products(request: Request, req: UserInput):
    json_value = req.payload
    data = str(json_value).replace('\x00', '')
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
