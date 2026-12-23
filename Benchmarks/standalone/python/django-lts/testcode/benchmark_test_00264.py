# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib


def update_credits(request):
    caption = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = '%s' % (caption,)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("credits/update", update_credits, name="credits-update"),
]
