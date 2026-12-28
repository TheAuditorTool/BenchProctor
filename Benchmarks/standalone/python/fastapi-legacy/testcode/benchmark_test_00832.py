# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


async def publish_visits(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    def normalize(value):
        return value.strip()
    data = normalize(forwarded_host)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}


router.add_api_route("/visits/publish", publish_visits, methods=["POST"])
