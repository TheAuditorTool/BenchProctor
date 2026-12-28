# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import jsonschema


class RosterSheet(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/duplicate")
async def duplicate_drivers(request: Request, req: RosterSheet):
    card = req.payload
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    data = '%s' % (card,)
    subject_panel = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(subject_panel, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
