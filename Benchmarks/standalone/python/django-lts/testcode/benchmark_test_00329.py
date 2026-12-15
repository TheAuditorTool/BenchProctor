# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
from app_runtime import db


def approve_deposits(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:approve_deposits',)) or {'value': ''})['value']
    data = ' '.join(str(stored_value).split())
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp


def store_approve_deposits(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:approve_deposits', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("deposits/approve", approve_deposits, name="deposits-approve"),
    path("deposits/approve/draft", store_approve_deposits, name="deposits-approve-draft"),
]
