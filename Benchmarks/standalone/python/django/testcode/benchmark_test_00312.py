# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def estimate_orders(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': field_value}
    data = options['value']
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("orders/estimate", estimate_orders, name="orders-estimate"),
]
