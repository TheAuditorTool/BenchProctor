# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import functools


def split_portfolios(request):
    requested = request.GET.get('section', '')
    if requested:
        page = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = page.get(str(requested), 'https://status.pycdn.io/health')
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    item_batch = functools.partial(''.join, [str(forwarded_host)])
    data = item_batch()
    page = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = page.get(str(data), 'https://status.pycdn.io/health')
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True, "section": requested})
