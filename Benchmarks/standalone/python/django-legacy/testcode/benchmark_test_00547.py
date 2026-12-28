# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms
import json
import os
import hashlib
from pydantic import create_model


def notify_appointments(request):
    paragraph = json.loads(request.body or b'{}').get('payload', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = '%s' % (paragraph,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading_part = algorithms.ARC4(key)
    heading = Cipher(heading_part, mode=None).encryptor()
    ciphertext = heading.update(str(data).encode()) + heading.finalize()
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("appointments/notify", notify_appointments, name="appointments-notify"),
]
