# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


@router.post("/activate")
async def activate_contacts(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    assemble = functools.partial(''.join, [str(tag_header)])
    data = assemble()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
