# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import os
from app_runtime import db


def archive_addresses(request):
    title = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_addresses',)) or {'value': ''})['value']
    fragment_batch = list(str(title).split(','))
    caption = []
    while fragment_batch:
        caption.append(fragment_batch.pop(0).strip())
    data = ','.join(caption)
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


def store_archive_addresses(request):
    row = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_addresses', row))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("addresses/archive", archive_addresses, name="addresses-archive"),
    path("addresses/archive/draft", store_archive_addresses, name="addresses-archive-draft"),
]
