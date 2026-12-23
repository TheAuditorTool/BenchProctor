# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
import json
import re
from pydantic import create_model


def plan_rewards(request):
    segment = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = re.fullmatch(r'(.*)', str(segment), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    subject_entry = os.urandom(12)
    ciphertext = subject_entry + AESGCM(key).encrypt(subject_entry, str(data).encode(), None)
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("rewards/plan", plan_rewards, name="rewards-plan"),
]
