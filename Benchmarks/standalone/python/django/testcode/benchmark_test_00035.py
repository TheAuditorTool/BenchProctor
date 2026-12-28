# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import jsonschema
import os
from pydantic import create_model


def pause_teams(request):
    item = request.COOKIES.get('session_token', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    data = '%s' % (item,)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})
