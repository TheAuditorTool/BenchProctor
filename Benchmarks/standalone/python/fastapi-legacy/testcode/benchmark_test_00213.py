# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
import base64
import pickle


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/contracts/archive", methods=["POST"])
async def archive_contracts(request: Request, req: UserInput):
    json_value = req.payload
    entry = str(json_value).split(',')
    data = ' '.join(entry)
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
