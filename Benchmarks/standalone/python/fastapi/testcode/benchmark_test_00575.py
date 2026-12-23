# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import io


router = APIRouter()


async def hold_stores(request: Request):
    user_id = request.query_params.get('id', '')
    fragment = io.StringIO()
    fragment.write(str(user_id))
    data = fragment.getvalue()
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/stores/hold", hold_stores, methods=["POST"])
