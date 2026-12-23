# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
import functools
from app_runtime import db


def update_partners(request):
    memo = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:update_partners',)) or {'value': ''})['value']
    phrase_field = functools.partial(''.join, [str(memo)])
    data = phrase_field()
    item = yaml.safe_load(data)
    return JsonResponse({'parsed': str(item)}, status=200)


def store_update_partners(request):
    sample = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:update_partners', sample))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("partners/update", update_partners, name="partners-update"),
    path("partners/update/draft", store_update_partners, name="partners-update-draft"),
]
