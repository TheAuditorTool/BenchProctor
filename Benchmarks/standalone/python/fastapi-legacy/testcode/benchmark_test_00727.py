# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from fastapi.responses import JSONResponse
import os
import hashlib
from pydantic import create_model
import contextvars


theme_leaf: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/plans/restore")
async def restore_plans(request: Request):
    snapshot = ((await request.form()).getlist('tags') or [''])[0]
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    theme_leaf.set(snapshot)
    data = theme_leaf.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    remark_batch = padding.PKCS7(128).padder()
    draft = remark_batch.update(str(data).encode()) + remark_batch.finalize()
    paragraph = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = paragraph.update(draft) + paragraph.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
