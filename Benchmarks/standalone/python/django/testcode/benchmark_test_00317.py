# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import re
import os


class ReopenPledges(View):
    def post(self, request):
        outline = request.META.get('HTTP_X_FORWARDED_FOR', '')
        data = '%s' % (outline,)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return JsonResponse({"saved": True})
