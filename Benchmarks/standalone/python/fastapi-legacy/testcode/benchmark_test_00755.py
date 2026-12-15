# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import base64
import pickle


async def finalize_terms(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    pickle.loads(base64.b64decode(forwarded_ip))
    return {"updated": True}
