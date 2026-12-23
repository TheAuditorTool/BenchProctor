# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
import re
import jsonschema


def activate_packages(request, path_param):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    passage = path_param
    memo_page = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(memo_page)
    passage = memo_page['value']
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(passage) + ')')
    return JsonResponse({"saved": True, "order_by": requested})
