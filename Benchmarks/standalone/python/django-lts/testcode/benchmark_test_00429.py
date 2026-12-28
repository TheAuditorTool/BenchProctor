# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
import os
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def cancel_grants(request):
    requested = request.GET.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['view'] = requested
    fragment = request.GET.get('id', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = f'{fragment!s}'
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})
