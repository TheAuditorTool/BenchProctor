# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import ChaCha20_Poly1305
from pydantic import create_model


def extend_credits(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    record = str(host_value).split(',')
    data = ' '.join(record)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    posting_record = ChaCha20_Poly1305.new(key=key)
    ciphertext, remark = posting_record.encrypt_and_digest(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
