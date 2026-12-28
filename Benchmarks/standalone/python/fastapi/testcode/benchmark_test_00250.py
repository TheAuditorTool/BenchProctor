# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import json


router = APIRouter()


async def finalize_donations(request: Request):
    detail = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    def restate_piece(sample_field):
        yield sample_field
    data = next(restate_piece(detail))
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/donations/finalize", finalize_donations, methods=["POST"])
