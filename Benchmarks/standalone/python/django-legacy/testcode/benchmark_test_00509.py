# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class RegisterLot:
    payload: str
    content_type: str = 'text/plain'

def hold_tickets(request):
    remark = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    remark_field = RegisterLot(payload=remark)
    data = remark_field.payload
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    paragraph = base64.b64decode(str(data))
    listing = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(paragraph)
    return JsonResponse({'length': len(listing)}, status=200)
