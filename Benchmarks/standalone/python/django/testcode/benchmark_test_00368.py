# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import os
from app_runtime import db


def show_coupons(request):
    part = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_coupons',)) or {'value': ''})['value']
    column_stack = []
    for portion in str(part).split(','):
        column_stack.append(portion.strip())
    data = ','.join(column_stack)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})


def store_show_coupons(request):
    cell = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_coupons', cell))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("coupons/show", show_coupons, name="coupons-show"),
    path("coupons/show/draft", store_show_coupons, name="coupons-show-draft"),
]
