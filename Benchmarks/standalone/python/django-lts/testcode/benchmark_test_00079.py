# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
import io
from marshmallow import Schema, fields


def pin_rentals(request):
    portion = request.FILES['upload'].read().decode('utf-8', 'ignore')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    excerpt_line = io.StringIO()
    excerpt_line.write(str(portion))
    data = excerpt_line.getvalue()
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})
