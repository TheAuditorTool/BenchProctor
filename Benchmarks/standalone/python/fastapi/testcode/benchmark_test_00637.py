# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from fastapi.responses import JSONResponse
import os
import hashlib
from pydantic import create_model


async def settle_badges(request: Request):
    posting = request.headers.get('host', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    clause_strip = list(str(posting).split(','))
    segment = []
    while clause_strip:
        segment.append(clause_strip.pop(0).strip())
    data = ','.join(segment)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    panel_sheet = ARC4(key)
    segment_unit = Cipher(panel_sheet, mode=None).encryptor()
    ciphertext = segment_unit.update(str(data).encode()) + segment_unit.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
