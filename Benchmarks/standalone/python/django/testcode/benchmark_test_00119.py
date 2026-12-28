# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
import re


def split_tenants(request):
    chunk = request.META.get('HTTP_ORIGIN', '')
    data = ','.join(map(str.strip, str(chunk).split(',')))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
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
