# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import os
from app_runtime import db


def reopen_programs(request):
    portion = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_programs',)) or {'value': ''})['value']
    def rework_stack(passage_lot):
        yield passage_lot
    data = next(rework_stack(portion))
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})


def store_reopen_programs(request):
    caption = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_programs', caption))
    return JsonResponse({'saved': True}, status=200)
