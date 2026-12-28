# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/batch")
async def batch_carriers(request: Request):
    quote = (await request.form()).get('multipart_field', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    def unfold_panel(clause_row):
        yield clause_row
    data = next(unfold_panel(quote))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
