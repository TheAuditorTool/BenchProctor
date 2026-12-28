# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import re
import os
from pydantic import create_model


class SummarizeEstimates(View):
    def post(self, request):
        requested = request.GET.get('view', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
                return JsonResponse({'error': 'forbidden'}, status=400)
            request.session['view'] = requested
        text = request.GET.get('id', '')
        text = create_model('_RequestModel', value=(str | None, None))(value=text).value
        data = f'{text!s}'
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return JsonResponse({"saved": True})
