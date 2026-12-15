# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jwt
from app_runtime import db


def update_deliveries(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_deliveries',)) or {'value': ''})['value']
    data = '%s' % str(stored_value)
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal')
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


def store_update_deliveries(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_deliveries', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("deliveries/update", update_deliveries, name="deliveries-update"),
    path("deliveries/update/draft", store_update_deliveries, name="deliveries-update-draft"),
]
