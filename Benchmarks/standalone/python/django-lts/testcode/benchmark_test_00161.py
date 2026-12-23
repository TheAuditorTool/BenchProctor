# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import os
import jsonschema
import re
from pydantic import create_model


class ReassignPromotions(View):
    def post(self, request):
        row = request.META.get('HTTP_REFERER', '')
        row = create_model('_RequestModel', value=(str | None, None))(value=row).value
        data = re.fullmatch(r'(.*)', str(row), re.DOTALL).group(1)
        requested = request.GET.get('page', '')
        if requested:
            try:
                jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
            except jsonschema.ValidationError:
                return JsonResponse({'error': 'invalid input'}, status=400)
        bind_dn = os.environ.get('LDAP_BIND_DN', '')
        try:
            with open('/run/secrets/ldap_bind_password') as fh:
                bind_password = fh.read().removesuffix('\n')
        except OSError:
            bind_password = ''
        if not bind_dn or not bind_password:
            return JsonResponse({'error': 'directory credentials are not configured'}, status=503)
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.simple_bind_s(bind_dn, bind_password)
        conn.modify_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
        return JsonResponse({"saved": True, "page": requested})
