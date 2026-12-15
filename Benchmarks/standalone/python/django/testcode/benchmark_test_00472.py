# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import re
import os
from pydantic import create_model


class PlanDeliveries(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", ua_value):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = ua_value
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(processed) + ')')
        return JsonResponse({"saved": True})
