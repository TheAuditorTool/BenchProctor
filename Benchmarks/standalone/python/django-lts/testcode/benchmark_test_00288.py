# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import AES
from Crypto.Hash import HMAC
from Crypto.Hash import SHA256
from Crypto.Util.Padding import pad
from marshmallow import Schema, fields


def assign_guests(request):
    remark = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    data = '%s' % str(remark)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    snapshot_group = os.urandom(16)
    ciphertext = snapshot_group + AES.new(key, AES.MODE_CBC, iv=snapshot_group).encrypt(pad(str(data).encode(), 16))
    ciphertext += HMAC.new(hashlib.sha256(b'mac:' + key).digest(), ciphertext, SHA256).digest()
    return JsonResponse({'length': len(ciphertext)}, status=200)
