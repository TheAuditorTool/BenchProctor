# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def detail_registrations(request: Request):
    accept_value = request.headers.get('accept', '')
    def normalize(value):
        return value.strip()
    data = normalize(accept_value)
    subprocess.run(['echo', data], shell=False)
    return {"updated": True}


router.add_api_route("/registrations/detail", detail_registrations, methods=["POST"])
