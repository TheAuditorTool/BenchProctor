# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from fastapi.responses import JSONResponse
from pydantic import create_model


def extend_line(raw):
    def deliver_column():
        return raw.strip()
    return deliver_column

async def list_refunds(request: Request):
    content = (await request.form()).get('multipart_field', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    summary_slip = extend_line(content)
    data = summary_slip()
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
