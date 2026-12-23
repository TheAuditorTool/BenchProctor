# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
from Crypto.Cipher import Blowfish
import base64
from marshmallow import Schema, fields


def plan_milestones(request):
    sentence = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data = '%s' % str(sentence)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading_unit = os.urandom(8)
    ciphertext = heading_unit + Blowfish.new(key, Blowfish.MODE_OFB, iv=heading_unit).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("milestones/plan", plan_milestones, name="milestones-plan"),
]
