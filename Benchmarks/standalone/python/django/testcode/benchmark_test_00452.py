# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def publish_prices(request):
    portion = request.body.decode('utf-8')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = portion.decode('utf-8', 'ignore') if isinstance(portion, bytes) else portion
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("prices/publish", publish_prices, name="prices-publish"),
]
