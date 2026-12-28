# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding


router = APIRouter()


@router.post("/extend/{id:path}")
async def extend_events(request: Request, id: str):
    notice = id
    piece_line = 'json' if str(notice).lstrip().startswith('{') else 'text'
    match piece_line:
        case 'json':
            data = str(notice).strip()
        case _:
            data = str(notice)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        listing_entry = serialization.load_pem_public_key(fh.read())
    card_item = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    listing_entry.verify(card_item, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
