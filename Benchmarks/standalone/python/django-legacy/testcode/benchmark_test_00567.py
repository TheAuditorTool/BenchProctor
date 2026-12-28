# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from cryptography.fernet import Fernet
import base64
import hashlib
import os
import json
from pydantic import create_model


def reassign_carriers(request):
    heading = json.loads(request.body or b'{}').get('payload', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = '%s' % (heading,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)
