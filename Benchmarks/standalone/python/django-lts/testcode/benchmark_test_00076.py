# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
from pydantic import create_model


def plan_balances(request):
    field = request.FILES['upload'].read().decode('utf-8', 'ignore')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading_lot = os.urandom(8)
    ciphertext = heading_lot + Blowfish.new(key, Blowfish.MODE_OFB, iv=heading_lot).encrypt(str(field).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("balances/plan", plan_balances, name="balances-plan"),
]
