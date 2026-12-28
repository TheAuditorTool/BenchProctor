# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.fernet import Fernet
import os
import json
from marshmallow import Schema, fields


def review_lessons(request):
    entry = request.META.get('HTTP_USER_AGENT', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    try:
        data = json.loads(entry).get('value', entry)
    except (json.JSONDecodeError, AttributeError):
        data = entry
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("lessons/review", review_lessons, name="lessons-review"),
]
