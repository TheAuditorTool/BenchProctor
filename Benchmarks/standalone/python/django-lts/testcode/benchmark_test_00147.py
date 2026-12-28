# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from marshmallow import Schema, fields


def archive_agreements(request):
    detail = request.META.get('HTTP_USER_AGENT', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    entries = {'value': detail}
    data = entries.get('value', '')
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    row_panel = base64.b64decode(str(data))
    title = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(row_panel))
    return JsonResponse({'length': len(title)}, status=200)


urlpatterns = [
    path("agreements/archive", archive_agreements, name="agreements-archive"),
]
