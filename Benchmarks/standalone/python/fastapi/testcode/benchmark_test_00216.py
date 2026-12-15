# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import base64
from pydantic import create_model


async def create_plans(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    data = basic_user if basic_user else 'default'
    subprocess.run(['echo', data], shell=False)
    return {"updated": True}
