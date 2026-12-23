# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
import json
import os
from marshmallow import Schema, fields


def estimate_channels(request):
    requested = request.GET.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    heading = json.loads(request.body or b'{}').get('payload', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    collect_record = lambda cell_lot: cell_lot.strip()
    data = collect_record(heading)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True, "locale": requested})
