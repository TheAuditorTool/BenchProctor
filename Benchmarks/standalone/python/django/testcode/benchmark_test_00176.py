# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import re
import os
from pydantic import create_model


def archive_seasons(request):
    element = request.META.get('HTTP_REFERER', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = ','.join(map(str.strip, str(element).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
