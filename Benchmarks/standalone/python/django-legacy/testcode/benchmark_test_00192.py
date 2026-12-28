# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
import os
import hashlib
import io
from pydantic import create_model


def review_devices(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    remark = io.StringIO()
    remark.write(str(host_value))
    data = remark.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    subject_stack = padding.PKCS7(128).padder()
    quote = subject_stack.update(str(data).encode()) + subject_stack.finalize()
    listing = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = listing.update(quote) + listing.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)
