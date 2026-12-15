# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


async def rank_plans(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    fields = {'value': upload_name}
    data = fields.get('value', '')
    parsed = json.loads(data)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/plans/rank", rank_plans, methods=["POST"])
