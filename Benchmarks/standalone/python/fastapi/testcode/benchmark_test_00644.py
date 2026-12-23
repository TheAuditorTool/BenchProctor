# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import Blowfish
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class RosterSheet(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/deposits/duplicate", methods=["POST"])
async def duplicate_deposits(request: Request, req: RosterSheet):
    sample = req.payload
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    slot_unit = list(str(sample).split(','))
    slot = []
    while slot_unit:
        slot.append(slot_unit.pop(0).strip())
    data = ','.join(slot)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    fragment = os.urandom(8)
    ciphertext = fragment + Blowfish.new(key, Blowfish.MODE_OFB, iv=fragment).encrypt(str(data).encode())
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
