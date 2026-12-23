# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
from dataclasses import dataclass
import json
import os
import jsonschema


@dataclass
class GazetteSlip:
    payload: str
    content_type: str = 'text/plain'

def reserve_budgets(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    memo = GazetteSlip(payload=nested_value)
    data = memo.payload
    requested = request.GET.get('channel', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True, "channel": requested})
