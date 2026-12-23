# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests
import functools


def finalize_invoices(request):
    requested = request.GET.get('section', '')
    if requested:
        summary = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = summary.get(str(requested), 'https://status.pycdn.io/health')
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    title_field = functools.partial(''.join, [str(forwarded_host)])
    data = title_field()
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True, "section": requested})


urlpatterns = [
    path("invoices/finalize", finalize_invoices, name="invoices-finalize"),
]
