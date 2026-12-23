# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import HttpResponse
from app_runtime import db


def reserve_portfolios(request):
    caption = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_portfolios',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(caption).split(',')))
    checked_path = os.path.normpath(data)
    with open('/var/app/data/' + str(checked_path), 'r') as listing_card:
        detail = listing_card.read()
    return HttpResponse(detail)


def store_reserve_portfolios(request):
    heading = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_portfolios', heading))
    return JsonResponse({'saved': True}, status=200)
