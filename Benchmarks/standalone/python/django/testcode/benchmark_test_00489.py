# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
import re
from marshmallow import Schema, fields


def tally_programs(request):
    content = request.POST.get('multipart_field', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = ','.join(map(str.strip, str(content).split(',')))
    requested = request.GET.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True, "direction": requested})
