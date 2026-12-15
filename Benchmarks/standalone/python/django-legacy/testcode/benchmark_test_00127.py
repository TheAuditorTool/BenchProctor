# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json


def close_installments(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    kind = 'json' if str(forwarded_host).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(forwarded_host).strip()
        case _:
            data = str(forwarded_host)
    parsed = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(parsed)}, status=200)


urlpatterns = [
    path("installments/close", close_installments, name="installments-close"),
]
