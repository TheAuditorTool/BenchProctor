# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from dataclasses import dataclass
from fastapi.responses import JSONResponse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/prescriptions/pin", methods=["POST"])
async def pin_prescriptions(request: Request):
    subject = request.headers.get('accept', '')
    form = FormData(payload=subject)
    data = form.payload
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
