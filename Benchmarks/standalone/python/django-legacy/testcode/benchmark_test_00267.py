# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap3
import re
import os


class BatchAllocations(View):
    def post(self, request):
        page = request.META.get('HTTP_X_FORWARDED_FOR', '')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", page):
            return JsonResponse({'error': 'forbidden'}, status=400)
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(page) + ')', attributes=['cn'])
        return JsonResponse({"saved": True})
