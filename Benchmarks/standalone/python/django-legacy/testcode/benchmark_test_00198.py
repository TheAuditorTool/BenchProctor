# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from cryptography.fernet import Fernet
import os
from pydantic import create_model


def detail_vendors(request):
    excerpt = request.COOKIES.get('session_token', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    data = ' '.join(str(excerpt).split())
    ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(data).encode())
    return JsonResponse({'length': len(ciphertext)}, status=200)


urlpatterns = [
    path("vendors/detail", detail_vendors, name="vendors-detail"),
]
