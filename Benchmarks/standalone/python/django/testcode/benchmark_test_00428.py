# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import hmac
import os


def create_suppliers(request):
    record = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = [note_card for note_card in [record, None] if note_card is not None][0]
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("suppliers/create", create_suppliers, name="suppliers-create"),
]
