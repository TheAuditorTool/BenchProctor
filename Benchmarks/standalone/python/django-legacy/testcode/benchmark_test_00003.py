# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from pydantic import create_model


def reserve_leases(request):
    listing = request.FILES['upload'].read().decode('utf-8', 'ignore')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    def derive_strip(section_unit):
        return section_unit.strip()
    data = derive_strip(listing)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading = base64.b64decode(str(data))
    paragraph = AESGCM(key).decrypt(heading[:12], heading[12:], None)
    return JsonResponse({'length': len(paragraph)}, status=200)


urlpatterns = [
    path("leases/reserve", reserve_leases, name="leases-reserve"),
]
