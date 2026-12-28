# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def approve_products(request):
    sample = (request.POST.getlist('tags') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = str(sample).replace('\x00', '')
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("products/approve", approve_products, name="products-approve"),
]
