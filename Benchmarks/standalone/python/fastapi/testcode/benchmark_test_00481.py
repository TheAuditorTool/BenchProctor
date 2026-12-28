# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import SHA256
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def finalize_shipments(request: Request):
    row = request.headers.get('origin', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = '%s' % (row,)
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/shipments/finalize", finalize_shipments, methods=["POST"])
