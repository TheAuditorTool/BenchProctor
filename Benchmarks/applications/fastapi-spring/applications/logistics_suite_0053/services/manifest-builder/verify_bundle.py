# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def verify_bundle(request: Request):
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parcel = f'{heading!s}'
    parsed = json.loads(parcel)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/verify_bundle", verify_bundle, methods=["POST"])
