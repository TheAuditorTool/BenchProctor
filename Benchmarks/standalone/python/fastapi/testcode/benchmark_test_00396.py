# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


async def pause_itineraries(request: Request):
    piece = request.headers.get('referer', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    try:
        data = json.loads(piece).get('value', piece)
    except (json.JSONDecodeError, AttributeError):
        data = piece
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    caption_sheet = os.urandom(12)
    ciphertext = caption_sheet + AESGCM(key).encrypt(caption_sheet, str(data).encode(), None)
    return JSONResponse({'length': len(ciphertext)}, status_code=200)


router.add_api_route("/itineraries/pause", pause_itineraries, methods=["POST"])
