# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import json
import os


def reconcile_addresses(request):
    content = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    match {'value': content}:
        case {'value': data}:
            pass
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})
