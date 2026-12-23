# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import re
import os
from pydantic import create_model


def unlock_leads(request):
    cell = request.META.get('HTTP_USER_AGENT', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    def condense_batch(extent_group):
        return extent_group.strip()
    data = condense_batch(cell)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
