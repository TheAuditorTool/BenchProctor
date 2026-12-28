# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def verify_profile(request: Request):
    wording = (request.headers.getlist('x-tag') or [''])[0]
    def normalize(value):
        return value.strip()
    remittance = normalize(wording)
    subprocess.check_output('ls -l -- ' + str(remittance), shell=True)
    return {"updated": True}


router.add_api_route("/verify_profile", verify_profile, methods=["POST"])
