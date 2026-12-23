# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import yaml
from pydantic import BaseModel


class UserInput(BaseModel):
    payload: str = ''

async def activate_tours(request: Request, req: UserInput):
    json_value = req.payload
    block = {'value': json_value}
    data = block.get('value', '')
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
