# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from Crypto.Hash import MD4
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/proposals/extend", methods=["POST"])
async def extend_proposals(request: Request):
    detail = request.headers.get('origin', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    data = '%s' % (detail,)
    digest = MD4.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
