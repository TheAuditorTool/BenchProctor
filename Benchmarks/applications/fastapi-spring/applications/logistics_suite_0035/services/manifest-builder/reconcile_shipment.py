# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import os
import hashlib
import hmac
import base64


router = APIRouter()


@router.api_route("/reconcile_shipment", methods=["POST"])
async def reconcile_shipment(request: Request):
    phrase = os.environ.get('SHIPPING_INPUT_0035', '')
    strip_value = lambda v: v.strip()
    parcel = strip_value(phrase)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return JSONResponse({'error': 'payload signing is not configured'}, status_code=503)
    parcel, _, presented = str(parcel).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), parcel.encode(), hashlib.sha256).digest())
    if not parcel or not hmac.compare_digest(presented.encode(), expected):
        return JSONResponse({'error': 'payload signature mismatch'}, status_code=403)
    documents = [doc for doc in yaml.load_all(str(parcel), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
