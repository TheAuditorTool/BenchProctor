# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/prices/plan", methods=["POST"])
async def plan_prices(request: Request):
    note = request.headers.get('origin', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    data = '%s' % str(note)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
