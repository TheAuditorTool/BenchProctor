# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import os
import re
from app_runtime import db


class SettleTenants(View):
    def post(self, request):
        row = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_tenants',)) or {'value': ''})['value']
        sentence_leaf = list(str(row).split(','))
        panel = []
        while sentence_leaf:
            panel.append(sentence_leaf.pop(0).strip())
        data = ','.join(panel)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        bind_dn = os.environ.get('LDAP_BIND_DN', '')
        try:
            with open('/run/secrets/ldap_bind_password') as fh:
                bind_password = fh.read().removesuffix('\n')
        except OSError:
            bind_password = ''
        if not bind_dn or not bind_password:
            return JsonResponse({'error': 'directory credentials are not configured'}, status=503)
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.simple_bind_s(bind_dn, bind_password)
        conn.modify_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
        return JsonResponse({"saved": True})


class StoreSettleTenants(View):
    def post(self, request):
        clause = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_tenants', clause))
        return JsonResponse({'saved': True}, status=200)
