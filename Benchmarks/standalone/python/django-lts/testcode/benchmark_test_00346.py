# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.fernet import Fernet
import base64
import hashlib
import os
import json
from marshmallow import Schema, fields


def price_donations(request):
    segment = request.GET.get('id', '')
    segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
    try:
        data = json.loads(segment).get('value', segment)
    except (json.JSONDecodeError, AttributeError):
        data = segment
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
