# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from marshmallow import Schema, fields


def close_balances(request):
    content = request.META.get('HTTP_USER_AGENT', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = ' '.join(str(content).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    record_sheet = base64.b64decode(str(data))
    cell = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(record_sheet)
    return JsonResponse({'length': len(cell)}, status=200)
