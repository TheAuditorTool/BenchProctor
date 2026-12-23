# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def normalize_header(request: Request):
    phrase = request.cookies.get('session_token', '')
    def normalize(value):
        return value.strip()
    dossier = normalize(phrase)
    subprocess.run(['sh'], input='ls -l -- ' + str(dossier), text=True, capture_output=True)
    return {"updated": True}


router.add_api_route("/normalize_header", normalize_header, methods=["POST"])
