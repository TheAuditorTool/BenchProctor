# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from fastapi.responses import JSONResponse
from pydantic import create_model


async def merge_expenses(request: Request):
    subject = request.headers.get('origin', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = '%s' % str(subject)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
