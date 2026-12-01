# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
from urllib.parse import unquote
import os


def BenchmarkTest00066(request):
    user_id = request.GET.get('id', '')
    data = unquote(user_id)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
