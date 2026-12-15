# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import yaml
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/activate")
async def activate_collections(request: Request, req: UserInput):
    json_value = req.payload
    data = json.loads(json_value).get('value', '')
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
