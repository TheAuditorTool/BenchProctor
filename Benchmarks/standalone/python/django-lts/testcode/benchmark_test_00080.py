# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import re
import os
from pydantic import create_model


class ActivateRosters(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
        data = referer_value if referer_value else 'default'
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return JsonResponse({"saved": True})
