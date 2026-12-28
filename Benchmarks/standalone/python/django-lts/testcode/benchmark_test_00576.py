# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import json
import os
import re
import io
from marshmallow import Schema, fields


class MergeDepartments(View):
    def post(self, request):
        fragment = json.loads(request.body or b'{}').get('payload', '')
        fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
        strip_record = io.StringIO()
        strip_record.write(str(fragment))
        data = strip_record.getvalue()
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return JsonResponse({"saved": True})
