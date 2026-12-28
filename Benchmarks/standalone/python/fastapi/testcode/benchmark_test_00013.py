# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def close_seasons(request: Request):
    detail = (await request.form()).get('multipart_field', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    def lay_sheet(topic_stack):
        yield topic_stack
    data = next(lay_sheet(detail))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/seasons/close", close_seasons, methods=["POST"])
