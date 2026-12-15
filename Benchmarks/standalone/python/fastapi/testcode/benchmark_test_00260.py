# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse


router = APIRouter()


async def finalize_devices(request: Request):
    user_id = request.query_params.get('id', '')
    data = '{}'.format(user_id)
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/devices/finalize", finalize_devices, methods=["POST"])
