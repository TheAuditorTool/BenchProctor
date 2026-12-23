# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def normalize_window(request: Request):
    wording = ((await request.form()).getlist('tags') or [''])[0]
    entries = {'value': wording}
    parcel = entries.get('value', '')
    parsed = yaml.safe_load(parcel)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/normalize_window", normalize_window, methods=["POST"])
