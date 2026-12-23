# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import os
from Crypto.Cipher import DES3
from Crypto.Util.Padding import pad
from fastapi.responses import JSONResponse
import io
import jsonschema


router = APIRouter()


@router.api_route("/proposals/review", methods=["POST"])
async def review_proposals(request: Request):
    draft = request.headers.get('referer', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    panel_group = io.StringIO()
    panel_group.write(str(draft))
    data = panel_group.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    column = os.urandom(8)
    ciphertext = column + DES3.new(key[:24], DES3.MODE_CBC, iv=column).encrypt(pad(str(data).encode(), 8))
    return JSONResponse({'length': len(ciphertext)}, status_code=200)
