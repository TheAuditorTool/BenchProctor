# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def restore_registrations(request: Request, req: UserInput):
    json_value = req.payload
    block = {'value': json_value}
    data = block.get('value', '')
    passage_column = yaml.safe_load(data)
    return JSONResponse({'parsed': str(passage_column)}, status_code=200)


router.add_api_route("/registrations/restore", restore_registrations, methods=["POST"])
