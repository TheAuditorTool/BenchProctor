# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from marshmallow import Schema, fields


def price_packages(request):
    sentence = request.META.get('HTTP_USER_AGENT', '')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    entries = {'value': sentence}
    data = entries.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    row_page = base64.b64decode(str(data))
    title = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(row_page)
    return JsonResponse({'length': len(title)}, status=200)
