# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
import re
import jsonschema


def create_channels(request):
    page = request.body.decode('utf-8')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    data = '%s' % str(page)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})
