# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import os
import re
import jsonschema


class SplitUnits(View):
    def post(self, request, path_param):
        heading = path_param
        _request_doc = {'value': heading}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        heading = _request_doc['value']
        sentence_strip = {'value': '', 'mode': 'plain'} | {'value': heading}
        data = sentence_strip['value']
        if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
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
