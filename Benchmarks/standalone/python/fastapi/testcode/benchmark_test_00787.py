# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import base64
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def extend_units(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/units/extend", extend_units, methods=["POST"])
