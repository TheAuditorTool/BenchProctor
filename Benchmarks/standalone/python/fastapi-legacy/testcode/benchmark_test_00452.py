# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from pydantic import create_model


async def archive_departments(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    def normalize(value):
        return value.strip()
    data = normalize(raw_body)
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
