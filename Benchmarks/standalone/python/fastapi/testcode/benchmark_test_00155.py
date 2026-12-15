# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def show_clinics(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = str(multipart_value)[:1048576]
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/clinics/show", show_clinics, methods=["POST"])
