# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
import re
from pydantic import create_model


def review_plans(request):
    requested = request.GET.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = request.POST.get('field', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = str(caption).replace('\x00', '')
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True, "direction": requested})
