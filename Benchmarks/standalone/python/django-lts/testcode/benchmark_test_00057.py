# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
import os
import jsonschema


def update_warranties(request):
    fragment = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", fragment):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(fragment) + ')')
    return JsonResponse({"saved": True})
