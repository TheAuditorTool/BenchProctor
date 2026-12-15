# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import os
from pydantic import create_model


class SubmitKits(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        data = f'{tag_value!s}'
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
        return JsonResponse({"saved": True})
