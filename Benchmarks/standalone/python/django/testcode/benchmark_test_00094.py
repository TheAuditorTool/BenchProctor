# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from pydantic import create_model


def confirm_rentals(request):
    caption = request.FILES['upload'].read().decode('utf-8', 'ignore')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = caption if caption else 'default'
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
