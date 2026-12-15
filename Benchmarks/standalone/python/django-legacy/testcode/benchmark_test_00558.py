# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
from marshmallow import Schema, fields


def approve_prescriptions(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    data = ','.join(map(str.strip, str(host_value).split(',')))
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})
