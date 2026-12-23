# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import base64
from pydantic import create_model


router = APIRouter()


@router.api_route("/grants/lock", methods=["POST"])
async def lock_grants(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    if basic_user:
        data = basic_user
    else:
        data = ''
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}
