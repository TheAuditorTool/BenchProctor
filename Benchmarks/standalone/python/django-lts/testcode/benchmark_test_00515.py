# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
from app_runtime import db


def reconcile_partners(request):
    clause = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_partners',)) or {'value': ''})['value']
    match {'value': clause}:
        case {'value': data}:
            pass
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})


def store_reconcile_partners(request):
    piece_leaf = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_partners', piece_leaf))
    return JsonResponse({'saved': True}, status=200)
