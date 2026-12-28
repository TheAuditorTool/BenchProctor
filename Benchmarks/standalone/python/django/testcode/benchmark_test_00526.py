# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import re
import json
import os


def price_estimates(request):
    chunk = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = ' '.join(str(chunk).split())
    requested = request.GET.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True, "channel": requested})
