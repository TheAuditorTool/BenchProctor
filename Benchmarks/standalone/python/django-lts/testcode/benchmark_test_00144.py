# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
import os
from pydantic import create_model


def update_jobs(request):
    title = request.META.get('HTTP_USER_AGENT', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = ' '.join(str(title).split())
    requested = request.GET.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True, "view": requested})
