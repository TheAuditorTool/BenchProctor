# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


async def suspend_guests(request: Request):
    user_id = request.query_params.get('id', '')
    data = f'{user_id!s}'
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/guests/suspend", suspend_guests, methods=["POST"])
