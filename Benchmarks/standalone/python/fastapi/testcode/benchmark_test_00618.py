# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def pause_wishlists(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = re.fullmatch(r'(.*)', str(multipart_value), re.DOTALL).group(1)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/wishlists/pause", pause_wishlists, methods=["POST"])
