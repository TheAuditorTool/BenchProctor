# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
from fastapi.responses import JSONResponse
from pydantic import create_model


def gather_unit(raw):
    def condense_entry():
        return raw.strip()
    return condense_entry

router = APIRouter()


@router.post("/archive")
async def archive_subscriptions(request: Request):
    content = (await request.form()).get('multipart_field', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    row_block = gather_unit(content)
    data = row_block()
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
