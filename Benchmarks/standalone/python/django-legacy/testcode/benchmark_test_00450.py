# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap3
import os
from marshmallow import Schema, fields


class RescheduleProposals(View):
    def post(self, request):
        host_value = request.META.get('HTTP_HOST', '')
        host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
        data = ','.join(map(str.strip, str(host_value).split(',')))
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return JsonResponse({"saved": True})
