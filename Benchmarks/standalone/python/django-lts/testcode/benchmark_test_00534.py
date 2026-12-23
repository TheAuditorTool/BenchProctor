# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from app_runtime import db


def reconcile_purchases(request):
    slot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_purchases',)) or {'value': ''})['value']
    data = '%s' % str(slot)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})


def store_reconcile_purchases(request):
    element_slip = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_purchases', element_slip))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("purchases/reconcile", reconcile_purchases, name="purchases-reconcile"),
    path("purchases/reconcile/draft", store_reconcile_purchases, name="purchases-reconcile-draft"),
]
