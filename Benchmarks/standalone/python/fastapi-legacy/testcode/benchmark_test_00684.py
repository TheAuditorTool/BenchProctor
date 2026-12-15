# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


async def reopen_balances(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    def normalize(value):
        return value.strip()
    data = normalize(forwarded_host)
    subprocess.check_output(['ls', '-l', '--', data])
    return {"updated": True}


router.add_api_route("/balances/reopen", reopen_balances, methods=["POST"])
