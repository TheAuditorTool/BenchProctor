# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


async def unlock_vehicles(request: Request):
    section = ((await request.form()).getlist('tags') or [''])[0]
    data = '%s' % (section,)
    phrase_part = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(phrase_part)}, status_code=200)


router.add_api_route("/vehicles/unlock", unlock_vehicles, methods=["POST"])
