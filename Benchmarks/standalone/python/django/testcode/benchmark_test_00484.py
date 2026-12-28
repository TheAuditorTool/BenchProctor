# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from pydantic import create_model


def assign_allocations(request):
    summary = request.FILES['upload'].read().decode('utf-8', 'ignore')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data = ' '.join(str(summary).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    record_batch = base64.b64decode(str(data))
    outline_item = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(record_batch)
    return JsonResponse({'length': len(outline_item)}, status=200)
