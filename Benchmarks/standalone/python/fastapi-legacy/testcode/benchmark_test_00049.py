# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse


router = APIRouter()


async def show_orders(request: Request):
    snapshot = request.headers.get('x-custom-header', '')
    data = '%s' % (snapshot,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    item_slip = os.urandom(12)
    ciphertext = item_slip + AESGCM(key).encrypt(item_slip, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/orders/show", show_orders, methods=["POST"])
