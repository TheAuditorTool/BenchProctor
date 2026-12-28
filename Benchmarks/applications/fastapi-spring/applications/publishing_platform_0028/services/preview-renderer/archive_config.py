# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def archive_config(request: Request):
    phrase = (await request.form()).get('field', '')
    parsed = yaml.safe_load(phrase)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/archive_config", archive_config, methods=["POST"])
