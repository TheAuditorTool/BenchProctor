# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib


def activate_suppliers(request):
    item = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    digest = hashlib.blake2b(str(item).encode(), digest_size=32).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("suppliers/activate", activate_suppliers, name="suppliers-activate"),
]
