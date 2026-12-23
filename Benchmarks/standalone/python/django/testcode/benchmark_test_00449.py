# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
from dataclasses import dataclass
import os
import jsonschema


@dataclass
class LeafletStrip:
    payload: str
    content_type: str = 'text/plain'

def confirm_suppliers(request):
    cell = request.body.decode('utf-8')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    item_part = LeafletStrip(payload=cell)
    data = item_part.payload
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True, "tab": requested})
