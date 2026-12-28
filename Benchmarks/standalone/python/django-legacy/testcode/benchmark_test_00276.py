# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import os
import re
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def create_contacts(request):
    requested = request.GET.get('page', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        request.session['page'] = requested
    heading = request.GET.get('id', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    detail_stack = 'json' if str(heading).lstrip().startswith('{') else 'text'
    match detail_stack:
        case 'json':
            data = str(heading).strip()
        case _:
            data = str(heading)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
