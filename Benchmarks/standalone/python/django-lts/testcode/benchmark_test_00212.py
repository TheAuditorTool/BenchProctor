# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import base64
import json
import os
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jwt
from pydantic import create_model


def batch_subscriptions(request):
    entry = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    requested = request.GET.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    header_b64, payload_b64, signature_b64 = str(entry).split('.')
    section_line = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    sentence = os.path.basename(str(section_line.get('kid', '')))
    with open('/etc/app/keys/' + sentence + '.pub', 'rb') as fh:
        posting = serialization.load_pem_public_key(fh.read())
    clause = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    posting.verify(clause, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("subscriptions/batch", batch_subscriptions, name="subscriptions-batch"),
]
