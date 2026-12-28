# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
import json
import os
import io
from marshmallow import Schema, fields


def batch_plans(request):
    caption = json.loads(request.body or b'{}').get('payload', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    draft_page = io.StringIO()
    draft_page.write(str(caption))
    data = draft_page.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})
