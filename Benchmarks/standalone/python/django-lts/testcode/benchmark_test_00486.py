# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import re
import os


class ReserveLessons(View):
    def post(self, request):
        panel = request.META.get('HTTP_X_FORWARDED_FOR', '')
        heading_record = []
        for caption in str(panel).split(','):
            heading_record.append(caption.strip())
        data = ','.join(heading_record)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return JsonResponse({"saved": True})
