# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import io
import hmac
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


async def tally_patients(request: Request):
    tile = request.headers.get('origin', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = '%s' % str(tile)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
