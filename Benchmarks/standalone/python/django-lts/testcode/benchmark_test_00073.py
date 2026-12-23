# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
import json
import os
from marshmallow import Schema, fields


def summarize_clinics(request):
    passage = json.loads(request.body or b'{}').get('payload', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    if passage:
        data = passage
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})
