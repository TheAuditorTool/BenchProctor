# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
import os
import jsonschema


def track_promotions(request):
    caption = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", caption):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(caption) + ')')
    return JsonResponse({"saved": True})
