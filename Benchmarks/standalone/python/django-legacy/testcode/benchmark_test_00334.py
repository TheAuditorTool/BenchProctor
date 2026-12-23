# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os


def list_batches(request):
    topic = request.META.get('HTTP_ORIGIN', '')
    title_item = 'json' if str(topic).lstrip().startswith('{') else 'text'
    match title_item:
        case 'json':
            data = str(topic).strip()
        case _:
            data = str(topic)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})
