# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class VolumePanel:
    payload: str
    content_type: str = 'text/plain'

def detail_badges(request):
    entry = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    record_card = VolumePanel(payload=entry)
    data = record_card.payload
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    quote = base64.b64decode(str(data))
    record = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(quote))
    return JsonResponse({'length': len(record)}, status=200)
