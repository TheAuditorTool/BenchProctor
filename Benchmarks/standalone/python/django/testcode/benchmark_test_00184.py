# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
import os
import jsonschema


def finalize_batches(request):
    item = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    data = f'{item!s}'
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})
