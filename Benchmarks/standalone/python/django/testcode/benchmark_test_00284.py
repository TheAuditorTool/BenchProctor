# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
import re
from app_runtime import db


def activate_facilities(request):
    content = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_facilities',)) or {'value': ''})['value']
    paragraph_lot = []
    for portion in str(content).split(','):
        paragraph_lot.append(portion.strip())
    data = ','.join(paragraph_lot)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})


def store_activate_facilities(request):
    item = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_facilities', item))
    return JsonResponse({'saved': True}, status=200)
