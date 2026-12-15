# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap3
from dataclasses import dataclass
import os


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class ReopenLots(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        form = FormData(payload=origin_value)
        data = form.payload
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return JsonResponse({"saved": True})
