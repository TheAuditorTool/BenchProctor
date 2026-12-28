# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from marshmallow import Schema, fields


def estimate_programs(request):
    draft = request.POST.get('field', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    field_sheet = base64.b64decode(str(draft))
    title = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(field_sheet)
    return JsonResponse({'length': len(title)}, status=200)
