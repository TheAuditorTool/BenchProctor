# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
import io
from marshmallow import Schema, fields


def summarize_agreements(request):
    tile = request.GET.get('id', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    notice_sheet = io.StringIO()
    notice_sheet.write(str(tile))
    data = notice_sheet.getvalue()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    notice = os.urandom(8)
    ciphertext = notice + Blowfish.new(key, Blowfish.MODE_OFB, iv=notice).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("agreements/summarize", summarize_agreements, name="agreements-summarize"),
]
