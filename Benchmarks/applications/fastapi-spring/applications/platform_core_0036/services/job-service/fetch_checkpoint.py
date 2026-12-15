# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def fetch_checkpoint(request: Request):
    blurb = request.headers.get('origin', '')
    handshake = blurb if blurb else 'default'
    parsed = yaml.safe_load(handshake)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/fetch_checkpoint", fetch_checkpoint, methods=["POST"])
