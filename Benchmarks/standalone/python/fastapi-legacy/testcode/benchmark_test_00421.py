# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import hashlib
import jsonschema


class DossierLine(BaseModel):
    payload: str = ''

router = APIRouter()


async def finalize_leases(request: Request, req: DossierLine):
    row = req.payload
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = '{}'.format(row)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    text_record = padding.PKCS7(128).padder()
    topic = text_record.update(str(data).encode()) + text_record.finalize()
    page = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = page.update(topic) + page.finalize()
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/leases/finalize", finalize_leases, methods=["POST"])
