# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import base64
from pydantic import create_model


router = APIRouter()


@router.api_route("/vendors/rank", methods=["POST"])
async def rank_vendors(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    data, _sep, _rest = str(basic_user).partition('\x00')
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return {"updated": True}
