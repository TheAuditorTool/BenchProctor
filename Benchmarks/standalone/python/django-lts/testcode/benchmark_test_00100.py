# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
import os
from pydantic import create_model


def rank_stores(request):
    sheet = request.META.get('HTTP_USER_AGENT', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = ' '.join(str(sheet).split())
    requested = request.GET.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True, "view": requested})
